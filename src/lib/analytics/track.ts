'use client';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const SESSION_KEY = 'op_session_id';
const UTM_KEY = 'op_utm';
const HIGH_INTENT_EVENTS = new Set(['whatsapp', 'form_submit', 'tel', 'mailto']);

export type TrackEvent =
  | 'click'
  | 'whatsapp'
  | 'tel'
  | 'mailto'
  | 'outbound'
  | 'form_submit'
  | 'cta'
  | 'popup_open'
  | 'popup_dismiss';

export interface TrackPayload {
  event: TrackEvent;
  label: string;
  href?: string;
  meta?: Record<string, unknown>;
}

interface UTMBlock {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
}

function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = uuid();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return '';
  }
}

export function getUTM(): UTMBlock | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const raw = sessionStorage.getItem(UTM_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as UTMBlock;
    return parsed && Object.keys(parsed).length ? parsed : undefined;
  } catch {
    return undefined;
  }
}

export function captureUTMFromUrl(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utm: UTMBlock = {};
    const map: Array<[keyof UTMBlock, string]> = [
      ['source', 'utm_source'],
      ['medium', 'utm_medium'],
      ['campaign', 'utm_campaign'],
      ['term', 'utm_term'],
      ['content', 'utm_content'],
    ];
    for (const [key, qp] of map) {
      const v = params.get(qp);
      if (v) utm[key] = v;
    }
    if (Object.keys(utm).length) {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
    }
  } catch {
    // ignore
  }
}

function getLanguage(): 'en' | 'es' {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = localStorage.getItem('language');
    if (stored === 'en' || stored === 'es') return stored;
  } catch {
    // ignore
  }
  return 'en';
}

function dispatchToGA4(p: TrackPayload, sessionId: string): void {
  if (typeof window === 'undefined' || !window.gtag) return;
  try {
    window.gtag('event', p.event, {
      label: p.label,
      page_location: window.location.href,
      page_path: window.location.pathname,
      session_id: sessionId,
      ...(p.meta || {}),
    });
  } catch {
    // ignore
  }
}

function dispatchToMetaPixel(p: TrackPayload): void {
  if (typeof window === 'undefined' || !window.fbq) return;
  try {
    if (p.event === 'form_submit') {
      window.fbq('track', 'Lead', { label: p.label });
    } else if (p.event === 'whatsapp') {
      window.fbq('trackCustom', 'WhatsAppClick', { label: p.label, href: p.href });
    } else if (p.event === 'tel' || p.event === 'mailto') {
      window.fbq('track', 'Contact', { label: p.label });
    }
  } catch {
    // ignore
  }
}

function dispatchToGoogleAds(p: TrackPayload): void {
  if (typeof window === 'undefined' || !window.gtag) return;
  const conversionId = process.env.NEXT_PUBLIC_GADS_CONVERSION_ID;
  const conversionLabel = process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL;
  if (!conversionId || !conversionLabel) return;
  if (!HIGH_INTENT_EVENTS.has(p.event)) return;
  try {
    window.gtag('event', 'conversion', {
      send_to: `${conversionId}/${conversionLabel}`,
      event_label: p.label,
    });
  } catch {
    // ignore
  }
}

export function trackEvent(payload: TrackPayload): void {
  if (typeof window === 'undefined') return;

  const sessionId = getSessionId();
  const utm = getUTM();
  const language = getLanguage();

  const body = JSON.stringify({
    ...payload,
    page: window.location.pathname,
    referrer: document.referrer || undefined,
    sessionId,
    language,
    utm,
  });

  try {
    let sent = false;
    if ('sendBeacon' in navigator) {
      const blob = new Blob([body], { type: 'application/json' });
      sent = navigator.sendBeacon('/api/track', blob);
    }
    if (!sent) {
      void fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // ignore
  }

  dispatchToGA4(payload, sessionId);
  dispatchToMetaPixel(payload);
  dispatchToGoogleAds(payload);
}
