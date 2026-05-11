import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { appendToSheet } from '@/lib/notify/sheet';
import { pushNewLead } from '@/lib/notify/telegram';

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const zoomCallSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Phone number must be at least 7 digits'),
  preferredDate: z.string().optional(),
  preferredTime: z.enum(['morning', 'afternoon', 'evening', 'flexible']).optional(),
  timezone: z.string().optional(),
  interest: z.enum(['studio', '1-bedroom', '2-bedroom', 'penthouse', 'investment', 'undecided']).optional(),
  message: z.string().optional(),
  language: z.enum(['en', 'es']).optional(),
  source: z.string().optional(),
  consent: z.boolean().refine(val => val === true, 'Consent is required'),
});

function getTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = rateLimitMap.get(ip);

  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 3600000 });
    return true;
  }

  if (limit.count >= 5) return false;
  limit.count++;
  return true;
}

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const timeWindowLabels: Record<string, string> = {
  morning: 'Morning (9 AM – 12 PM AST)',
  afternoon: 'Afternoon (12 PM – 4 PM AST)',
  evening: 'Evening (4 PM – 7 PM AST)',
  flexible: 'Flexible',
};

const interestLabels: Record<string, string> = {
  studio: 'Studio',
  '1-bedroom': '1 Bedroom',
  '2-bedroom': '2 Bedroom',
  penthouse: 'Penthouse',
  investment: 'Investment / ROI strategy',
  undecided: 'Still exploring',
};

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const data = zoomCallSchema.parse(body);

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('SMTP credentials not configured');
      return NextResponse.json(
        { error: 'Email service not configured. Please contact support.' },
        { status: 500 }
      );
    }

    const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;
    const contactEmail = process.env.CONTACT_EMAIL || 'sales@oceanparadiserd.com';
    const isSpanish = data.language === 'es';

    const timeLabel = data.preferredTime ? timeWindowLabels[data.preferredTime] : 'Not specified';
    const interestLabel = data.interest ? interestLabels[data.interest] : 'Not specified';

    const salesHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .badge { display: inline-block; background: #fee2e2; color: #dc2626; font-weight: bold; padding: 6px 14px; border-radius: 999px; font-size: 12px; letter-spacing: 0.05em; text-transform: uppercase; margin-bottom: 16px; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 16px; }
            .field-label { font-weight: bold; color: #0284C7; margin-bottom: 4px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; }
            .field-value { color: #333; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Zoom Call Request</h1>
              <p>Ocean Paradise Beach Condos</p>
            </div>
            <div class="content">
              <div class="badge">High Priority Lead</div>
              <p>A prospect has requested a private Zoom consultation. Reach out within 24 hours.</p>

              <div class="field">
                <div class="field-label">Contact</div>
                <div class="field-value">
                  <strong>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</strong><br>
                  Email: <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a><br>
                  Phone: <a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a>
                </div>
              </div>

              <div class="field">
                <div class="field-label">Preferred Date</div>
                <div class="field-value">${data.preferredDate ? escapeHtml(data.preferredDate) : 'Not specified'}</div>
              </div>

              <div class="field">
                <div class="field-label">Preferred Time Window</div>
                <div class="field-value">${escapeHtml(timeLabel)}</div>
              </div>

              <div class="field">
                <div class="field-label">Timezone</div>
                <div class="field-value">${data.timezone ? escapeHtml(data.timezone) : 'Not specified'}</div>
              </div>

              <div class="field">
                <div class="field-label">Primary Interest</div>
                <div class="field-value">${escapeHtml(interestLabel)}</div>
              </div>

              ${
                data.message
                  ? `<div class="field"><div class="field-label">Notes</div><div class="field-value">${escapeHtml(data.message)}</div></div>`
                  : ''
              }

              <div class="field">
                <div class="field-label">Lead Source</div>
                <div class="field-value">${data.source ? escapeHtml(data.source) : 'Direct'}</div>
              </div>

              <div class="field">
                <div class="field-label">Language</div>
                <div class="field-value">${isSpanish ? 'Spanish' : 'English'}</div>
              </div>

              <hr style="border: 1px solid #e5e7eb; margin: 20px 0;">
              <div style="font-size: 12px; color: #6b7280;">
                <p>IP: ${ip}<br>
                ${new Date().toLocaleString('en-US', { timeZone: 'America/Santo_Domingo' })} (DR Time)</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const userHtml = isSpanish
      ? `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
              .button { display: inline-block; background: #0EA5E9; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header"><h1>¡Solicitud Recibida!</h1><p>Ocean Paradise Beach Condos</p></div>
              <div class="content">
                <p>Hola ${escapeHtml(data.firstName)},</p>
                <p>Recibimos tu solicitud de llamada Zoom. Un asesor senior te enviará un enlace de Zoom con dos opciones de horario en las próximas 24 horas.</p>
                <p><strong>Lo que confirmamos:</strong></p>
                <ul>
                  <li>Fecha preferida: ${data.preferredDate ? escapeHtml(data.preferredDate) : 'Por confirmar'}</li>
                  <li>Ventana horaria: ${escapeHtml(timeLabel)}</li>
                  <li>Interés principal: ${escapeHtml(interestLabel)}</li>
                </ul>
                <p>Mientras tanto, explora nuestras propiedades y amenidades:</p>
                <div style="text-align: center;">
                  <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://oceanparadise.do'}/properties" class="button">Ver Propiedades</a>
                </div>
                <p style="margin-top: 30px; font-size: 12px; color: #6b7280;">Si necesitas asistencia inmediata, llámanos al +1 (809) 860-0000.</p>
              </div>
            </div>
          </body>
        </html>
      `
      : `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
              .button { display: inline-block; background: #0EA5E9; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header"><h1>Your Zoom Call Request Was Received</h1><p>Ocean Paradise Beach Condos</p></div>
              <div class="content">
                <p>Hi ${escapeHtml(data.firstName)},</p>
                <p>Thank you for requesting a Zoom consultation with one of our senior advisors. We'll email you a Zoom link with two suggested time slots within the next 24 hours.</p>
                <p><strong>What we have on file:</strong></p>
                <ul>
                  <li>Preferred date: ${data.preferredDate ? escapeHtml(data.preferredDate) : 'To be confirmed'}</li>
                  <li>Time window: ${escapeHtml(timeLabel)}</li>
                  <li>Primary interest: ${escapeHtml(interestLabel)}</li>
                </ul>
                <p>While you wait, feel free to explore our properties and amenities:</p>
                <div style="text-align: center;">
                  <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://oceanparadise.do'}/properties" class="button">Browse Properties</a>
                </div>
                <p style="margin-top: 30px; font-size: 12px; color: #6b7280;">If you need immediate assistance, call us at +1 (809) 860-0000.</p>
              </div>
            </div>
          </body>
        </html>
      `;

    const transporter = getTransporter();
    const ccEmail = process.env.LEAD_CC_EMAIL;

    await transporter.sendMail({
      from: `"Ocean Paradise Website" <${fromEmail}>`,
      to: contactEmail,
      cc: ccEmail || undefined,
      replyTo: data.email,
      subject: `HIGH PRIORITY - Zoom Call Request: ${data.firstName} ${data.lastName}`,
      html: salesHtml,
    });

    await transporter.sendMail({
      from: `"Ocean Paradise Beach Condos" <${fromEmail}>`,
      to: data.email,
      subject: isSpanish
        ? 'Tu solicitud de llamada Zoom — Ocean Paradise'
        : 'Your Zoom call request — Ocean Paradise',
      html: userHtml,
    });

    // Persist + push (non-blocking)
    void appendToSheet({
      event: 'form_submit',
      label: 'zoom_call',
      page: data.source || '/zoom-call',
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      timezone: data.timezone,
      interest: data.interest,
      message: data.message,
      language: data.language,
      ip,
      userAgent: request.headers.get('user-agent') || '',
    });
    void pushNewLead({
      kind: 'zoom_call',
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      interest: interestLabel,
      preferredDate: data.preferredDate,
      preferredTime: timeLabel,
      message: data.message,
      page: data.source,
    });

    return NextResponse.json({
      success: true,
      message: 'Your Zoom call request has been received. We will reach out within 24 hours.',
    });
  } catch (error) {
    console.error('Zoom call form error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: 'Invalid form data',
          details: error.errors.map(e => ({ field: e.path.join('.'), message: e.message })),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
