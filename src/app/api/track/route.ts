import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { appendToSheet } from '@/lib/notify/sheet';
import { pushHighIntentClick } from '@/lib/notify/telegram';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 60;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = rateLimitMap.get(ip);
  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    return true;
  }
  if (limit.count >= MAX_PER_WINDOW) return false;
  limit.count++;
  return true;
}

const utmSchema = z
  .object({
    source: z.string().max(100).optional(),
    medium: z.string().max(100).optional(),
    campaign: z.string().max(200).optional(),
    term: z.string().max(200).optional(),
    content: z.string().max(200).optional(),
  })
  .optional();

const trackSchema = z.object({
  event: z.enum([
    'click',
    'whatsapp',
    'tel',
    'mailto',
    'outbound',
    'form_submit',
    'cta',
    'popup_open',
    'popup_dismiss',
  ]),
  label: z.string().min(1).max(200),
  href: z.string().max(2000).optional(),
  page: z.string().max(500).optional(),
  referrer: z.string().max(2000).optional(),
  utm: utmSchema,
  sessionId: z.string().max(100).optional(),
  language: z.enum(['en', 'es']).optional(),
  meta: z.record(z.unknown()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return new NextResponse(null, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    if (!body) return new NextResponse(null, { status: 400 });

    const parsed = trackSchema.safeParse(body);
    if (!parsed.success) return new NextResponse(null, { status: 400 });
    const data = parsed.data;
    const userAgent = request.headers.get('user-agent') || '';

    void appendToSheet({
      ...data,
      ip,
      userAgent,
    });

    if (data.event === 'whatsapp' || data.event === 'tel' || data.event === 'mailto') {
      void pushHighIntentClick({
        event: data.event,
        href: data.href,
        page: data.page,
        ip,
        utm: data.utm,
      });
    }

    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error('[track] error:', err);
    return new NextResponse(null, { status: 500 });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 200 });
}
