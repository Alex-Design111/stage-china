// Google Analytics 4. Paste the Measurement ID (G-XXXXXXXXXX) below and rebuild: the build adds the
// tag to every page, the app reports each page view, and these conversions are sent:
//   generate_lead   – brief form sent (also visible as a view of /thank-you)
//   contact_click   – clicks on email, phone, WhatsApp, Telegram or the WeChat QR code (method = which one)
export const GA4_ID = "G-H1N9F0B41X";

// Yandex (search in Russia). Paste the values and rebuild:
//   YANDEX_METRICA_ID   – the counter number from metrika.yandex.ru (Yandex's analytics; Yandex also uses its
//                         visitor data for ranking). Page views, leads and contact clicks are sent like GA4.
//   YANDEX_VERIFICATION – the code from webmaster.yandex.ru → "Meta tag" confirmation method (only the content="…" part)
export const YANDEX_METRICA_ID = "114946864";
export const YANDEX_VERIFICATION = "";

type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | null => (typeof window !== "undefined" && (window as unknown as { gtag?: Gtag }).gtag) || null;
const ym = (...args: unknown[]) => {
  if (!YANDEX_METRICA_ID || typeof window === "undefined") return;
  (window as unknown as { ym?: Gtag }).ym?.(Number(YANDEX_METRICA_ID), ...args);
};

export const landing = typeof window === "undefined" ? "" : window.location.pathname;

export function trackBrief(event: "proposal_click" | "venue_shortlist_click" | "brief_open" | "brief_start" | "brief_error") {
  gtag()?.("event", event, { landing_path: landing, source_path: window.location.pathname });
}

let lastPath = "";
export function trackPageView(path: string, title: string) {
  const g = gtag();
  if (path === lastPath) return;
  lastPath = path;
  g?.("event", "page_view", { page_location: window.location.origin + path, page_path: path, page_title: title });
  ym("hit", window.location.origin + path, { title });
}

export function trackApplicationClick(role: string) {
  gtag()?.("event", "job_application_click", { role });
}

export function trackContactClick(method: string) {
  gtag()?.("event", "contact_click", { method, landing_path: landing });
  ym("reachGoal", "contact_click", { method });
}

export function trackLead(format?: string) {
  gtag()?.("event", "generate_lead", { form: "brief", landing_path: landing, source_path: window.location.pathname, format: format ?? "" });
  ym("reachGoal", "lead", { format: format ?? "" });
}

// Snippet the build puts in <head> when GA4_ID is set (page views are sent by the app, not on load)
export function ga4HeadSnippet(): string {
  if (import.meta.env.VITE_LOCAL_PREVIEW === "1") return "";
  const parts: string[] = [];
  if (YANDEX_VERIFICATION) parts.push(`<meta name="yandex-verification" content="${YANDEX_VERIFICATION}" />`);
  if (GA4_ID) parts.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4_ID}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:false});</script>`);
  // Yandex Metrica: "defer" = no automatic first hit, the app reports each page itself (as with GA4)
  if (YANDEX_METRICA_ID) parts.push(`<script>(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${Number(YANDEX_METRICA_ID)},"init",{defer:true,clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});</script>`);
  return parts.join("\n    ");
}
