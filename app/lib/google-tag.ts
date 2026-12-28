import { createVisit } from './portfolio-analytics';

export const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-W1DGXDPH5E';

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
    [flag: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function isPortfolioSite() {
  return /^G-[A-Z0-9]+$/.test(measurementId)
    && ['www.kissingerhu.com', 'kissingerhu.com'].includes(window.location.hostname);
}

export function stopMeasurement() {
  window[`ga-disable-${measurementId}`] = true;
}

export function startMeasurement() {
  const target = window;
  target[`ga-disable-${measurementId}`] = false;
  target.dataLayer ??= [];
  // eslint-disable-next-line prefer-rest-params -- gtag expects an Arguments object.
  target.gtag ??= function () { target.dataLayer!.push(arguments); };
  const tag = target.gtag;
  if (!document.getElementById('kh-google-tag')) {
    tag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_personalization: 'denied', ad_user_data: 'denied',
    });
    tag('js', new Date());
    tag('config', measurementId, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.id = 'kh-google-tag';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }
  // Keep source attribution without sending a referring URL's query or fragment.
  const referrer = document.referrer ? new URL(document.referrer).origin : '';
  return createVisit(location.origin, referrer, (event, fields) => {
    if (event === 'page_view') {
      const { page_location, page_title, page_referrer, content_group } = fields;
      tag('set', { page_location, page_title, page_referrer, content_group });
    }
    tag('event', event, { ...fields, send_to: measurementId });
  }, () => performance.now());
}
