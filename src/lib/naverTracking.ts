type Conversion = 'lead' | 'custom001';

type WcsWindow = Window & {
  wcs_add?: Record<string, string>;
  wcs?: {
    inflow: (domain: string) => void;
    trans: (event: { type: Conversion }) => void;
  };
  wcs_do?: () => void;
};

const domain = '16882283.com';
const pending: Conversion[] = [];
let lastPage = '';

export function isTrackingHost() {
  return (
    typeof window !== 'undefined' &&
    [domain, `www.${domain}`].includes(window.location.hostname)
  );
}

function send(type: Conversion) {
  try {
    (window as WcsWindow).wcs?.trans({ type });
  } catch {
    // Tracking errors must never change the result of a saved inquiry.
  }
}

export function trackPage() {
  if (!isTrackingHost()) return;
  const browser = window as WcsWindow;
  const page = window.location.pathname + window.location.search;
  if (!browser.wcs || !browser.wcs_do || page === lastPage) return;

  try {
    browser.wcs_add = browser.wcs_add || {};
    browser.wcs_add.wa = 's_8550fde9a2f';
    browser.wcs.inflow(domain);
    browser.wcs_do();
    lastPage = page;
    pending.splice(0).forEach(send);
  } catch {
    // Allow a later navigation to retry if the external script failed.
  }
}

function convert(type: Conversion) {
  if (!isTrackingHost()) return;
  if (lastPage) send(type);
  else if (pending.length < 20) pending.push(type);
}

export function trackInquiry() {
  convert('lead');
}

export function trackPhoneClick(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest('a[href^="tel:" i]')) {
    // Reserve custom001 for phone clicks in Naver Ads reports.
    convert('custom001');
  }
}
