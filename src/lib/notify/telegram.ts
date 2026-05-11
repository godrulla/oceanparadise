const TIMEOUT_MS = 3000;

export async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.warn('[telegram] non-OK:', res.status, body.slice(0, 200));
    }
  } catch (err) {
    console.warn('[telegram] send failed:', err instanceof Error ? err.message : err);
  } finally {
    clearTimeout(timer);
  }
}

const escape = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface LeadPushInput {
  kind: 'contact' | 'zoom_call';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interest?: string;
  inquiryType?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  page?: string;
  utm?: { source?: string; medium?: string; campaign?: string };
}

export async function pushNewLead(input: LeadPushInput): Promise<void> {
  const head = input.kind === 'zoom_call' ? '🎥 New Zoom call request' : '🔥 New lead';
  const lines: string[] = [
    `<b>${head}</b>`,
    `${escape(input.firstName)} ${escape(input.lastName)}`,
    `📧 ${escape(input.email)}`,
    `📱 ${escape(input.phone)}`,
  ];
  if (input.interest) lines.push(`🏠 Interest: ${escape(input.interest)}`);
  if (input.inquiryType) lines.push(`📋 Inquiry: ${escape(input.inquiryType)}`);
  if (input.preferredDate || input.preferredTime) {
    lines.push(`🗓 ${escape(input.preferredDate || '—')} / ${escape(input.preferredTime || 'flexible')}`);
  }
  if (input.message) {
    const trimmed = input.message.length > 300 ? input.message.slice(0, 300) + '…' : input.message;
    lines.push(`💬 ${escape(trimmed)}`);
  }
  if (input.page) lines.push(`📄 ${escape(input.page)}`);
  if (input.utm?.source) {
    const utmStr = [input.utm.source, input.utm.medium, input.utm.campaign].filter(Boolean).join(' / ');
    lines.push(`🎯 ${escape(utmStr)}`);
  }
  await sendTelegram(lines.join('\n'));
}

interface ClickPushInput {
  event: 'whatsapp' | 'tel' | 'mailto';
  href?: string;
  page?: string;
  ip?: string;
  utm?: { source?: string; medium?: string; campaign?: string };
}

export async function pushHighIntentClick(input: ClickPushInput): Promise<void> {
  const icon = input.event === 'whatsapp' ? '📲' : input.event === 'tel' ? '📞' : '✉️';
  const verb =
    input.event === 'whatsapp' ? 'WhatsApp click' : input.event === 'tel' ? 'Phone click' : 'Email click';
  const lines = [`${icon} <b>${verb}</b>`];
  if (input.href) lines.push(`🔗 ${escape(input.href)}`);
  if (input.page) lines.push(`📄 ${escape(input.page)}`);
  if (input.utm?.source) {
    const utmStr = [input.utm.source, input.utm.medium, input.utm.campaign].filter(Boolean).join(' / ');
    lines.push(`🎯 ${escape(utmStr)}`);
  }
  await sendTelegram(lines.join('\n'));
}
