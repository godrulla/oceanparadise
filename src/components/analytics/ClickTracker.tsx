'use client';

import { useEffect } from 'react';
import { trackEvent, type TrackEvent } from '@/lib/analytics/track';

function classify(href: string, currentHost: string): { event: TrackEvent; label: string } | null {
  if (!href) return null;
  if (href.startsWith('tel:')) return { event: 'tel', label: href.slice(4) };
  if (href.startsWith('mailto:')) return { event: 'mailto', label: href.slice(7).split('?')[0] };
  if (/wa\.me|api\.whatsapp\.com|whatsapp\.com\/send/i.test(href)) {
    return { event: 'whatsapp', label: 'whatsapp_link' };
  }
  if (/^https?:\/\//i.test(href)) {
    try {
      const url = new URL(href);
      if (url.host && url.host !== currentHost) {
        return { event: 'outbound', label: url.host };
      }
    } catch {
      // ignore
    }
  }
  return null;
}

export default function ClickTracker() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest('a, button, [data-track]') as HTMLElement | null;
      if (!anchor) return;

      const explicitLabel = anchor.getAttribute('data-track');
      const explicitEvent = (anchor.getAttribute('data-track-event') as TrackEvent | null) || null;
      const href = anchor.getAttribute('href') || '';
      const meta: Record<string, string> = {};
      for (const attr of Array.from(anchor.attributes)) {
        if (attr.name.startsWith('data-track-meta-')) {
          meta[attr.name.replace('data-track-meta-', '')] = attr.value;
        }
      }

      if (explicitLabel) {
        const auto = classify(href, window.location.host);
        trackEvent({
          event: explicitEvent || auto?.event || 'cta',
          label: explicitLabel,
          href: href || undefined,
          meta: Object.keys(meta).length ? meta : undefined,
        });
        return;
      }

      const auto = classify(href, window.location.host);
      if (auto) {
        trackEvent({
          event: auto.event,
          label: auto.label,
          href,
          meta: Object.keys(meta).length ? meta : undefined,
        });
      }
    };

    document.addEventListener('click', handler, true);
    return () => document.removeEventListener('click', handler, true);
  }, []);

  return null;
}
