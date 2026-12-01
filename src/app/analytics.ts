// Google Analytics 4. Paste the Measurement ID (G-XXXXXXXXXX) below and rebuild: the build adds the
// tag to every page, the app reports each page view, and these conversions are sent:
//   generate_lead   – brief form sent (also visible as a view of /thank-you)
//   contact_click   – clicks on email, phone, WhatsApp, Telegram or the WeChat QR code (method = which one)
export const GA4_ID = "";

type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | null => (typeof window !== "undefined" && (window as unknown as { gtag?: Gtag }).gtag) || null;

let lastPath = "";
export function trackPageView(path: string, title: string) {
  const g = gtag();
  if (!g || path === lastPath) return;
  lastPath = path;
  g("event", "page_view", { page_location: window.location.origin + path, page_path: path, page_title: title });
}

export function trackContactClick(method: string) {
  gtag()?.("event", "contact_click", { method });
}

export function trackLead(format?: string) {
  gtag()?.("event", "generate_lead", { form: "brief", format: format ?? "" });
}

// Snippet the build puts in <head> when GA4_ID is set (page views are sent by the app, not on load)
export function ga4HeadSnippet(): string {
  if (!GA4_ID) return "";
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:false});</script>`;
}
