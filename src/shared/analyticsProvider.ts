declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

function appendScript(script: HTMLScriptElement) {
  document.head.appendChild(script);
}

function setupGa4(measurementId: string) {
  if (document.querySelector('script[data-analytics="ga4-src"]')) {
    return;
  }

  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  gaScript.dataset.analytics = 'ga4-src';
  appendScript(gaScript);

  const inlineScript = document.createElement('script');
  inlineScript.dataset.analytics = 'ga4-inline';
  inlineScript.text = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', '${measurementId}', { send_page_view: false });
  `;
  appendScript(inlineScript);
}

function setupPlausible(domain: string) {
  if (document.querySelector('script[data-analytics="plausible-src"]')) {
    return;
  }

  const plausibleScript = document.createElement('script');
  plausibleScript.defer = true;
  plausibleScript.src = 'https://plausible.io/js/script.js';
  plausibleScript.dataset.domain = domain;
  plausibleScript.dataset.analytics = 'plausible-src';
  appendScript(plausibleScript);
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;

  const gaMeasurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;

  if (gaMeasurementId) {
    setupGa4(gaMeasurementId);
  }

  if (plausibleDomain) {
    setupPlausible(plausibleDomain);
  }
}
