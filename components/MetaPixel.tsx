'use client';

import Script from 'next/script';

const DEFAULT_PIXEL_ID = '2641809386279360';
const rawPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || DEFAULT_PIXEL_ID;

export const META_PIXEL_ID = /^\d{5,20}$/.test(rawPixelId)
  ? rawPixelId
  : DEFAULT_PIXEL_ID;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
    __fpccPixelInit?: boolean;
  }
}

// Track confirmed pass IDs so CompleteRegistration can never fire twice for the same registration
const trackedPassIds = new Set<string>();

/**
 * Fires Meta Pixel CompleteRegistration strictly after confirmed server success.
 * Never transmits personal identifying information in tracking parameters.
 */
export function trackCompleteRegistration(guestCount: number, passId?: string) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  if (passId && trackedPassIds.has(passId)) {
    return;
  }
  try {
    if (passId) {
      trackedPassIds.add(passId);
    }
    window.fbq('track', 'CompleteRegistration', {
      content_name: 'Felix Plaza Christmas Carnival 2026',
      content_category: 'Event Registration',
      status: true,
      num_items: Math.max(1, Math.min(20, guestCount)),
    });
  } catch {
    // Non-blocking analytics failure
  }
}

export default function MetaPixel() {
  return (
    <>
      <Script id="meta-pixel-base" strategy="afterInteractive">
        {`
          if (!window.__fpccPixelInit) {
            window.__fpccPixelInit = true;
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          }
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
