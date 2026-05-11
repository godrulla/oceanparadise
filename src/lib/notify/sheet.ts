export interface SheetPayload {
  event:
    | 'click'
    | 'whatsapp'
    | 'tel'
    | 'mailto'
    | 'outbound'
    | 'form_submit'
    | 'cta'
    | 'popup_open'
    | 'popup_dismiss';
  label: string;
  page?: string;
  href?: string;
  referrer?: string;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    term?: string;
    content?: string;
  };
  sessionId?: string;
  language?: 'en' | 'es';
  meta?: Record<string, unknown>;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  timezone?: string;
  interest?: string;
  inquiryType?: string;
  message?: string;
  ip?: string;
  userAgent?: string;
}

const TIMEOUT_MS = 2500;

export async function appendToSheet(payload: SheetPayload): Promise<void> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: 'follow',
    });
  } catch (err) {
    console.warn('[sheet] append failed:', err instanceof Error ? err.message : err);
  } finally {
    clearTimeout(timer);
  }
}
