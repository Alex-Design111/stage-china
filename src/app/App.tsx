import { useDialogFocus } from "./useDialogFocus";
import { useState, useEffect } from "react";
import { C, type Page } from "./content";
import { IMGS, VIDEOS } from "./images";
import { VideoBg, SectionHeading, CaseCard, EndingSection, Placeholder, FitText, Picture, SocialButtons, WeChatLink, Accordion, TitleRow } from "./ui";
import { Play, X } from "lucide-react";
import { NavBar } from "./NavBar";
import { MarketPage } from "./MarketPage";
import { MARKETS, marketPage } from "./seo/markets";
import { LocalPageView } from "./LocalPage";
import { CasePage } from "./CasePage";
import { Careers } from "./Careers";
import { ClientFeedback } from "./ClientFeedback";
import { TeamPage } from "./TeamPage";
import { PlanningLinks, ServicesHubPage, ServicePage, CityPage, SupportPage, GuidesHubPage, GuidePage, VenuesHubPage, VenueCityPage, ThanksPage, type NavProps } from "./InfoPages";
import { SERVICES } from "./seo/services";
import { CITIES } from "./seo/cities";
import { trackPageView, trackApplicationClick, trackContactClick, trackBrief } from "./analytics";
import { animateScrollTo, useSectionPaging } from "./smoothScroll";
import { parsePath, routePath, seoFor, jsonLdFor, casePath, servicePath, cityPath, SUPPORT_PATH, SITE_ORIGIN, type Seo, type Route } from "./routes";

// Pages that show one item (its id sits in caseId)
const DETAIL: Page[] = ["case", "service", "city", "guide", "venue", "market"];


// Which background sits under the top menu: "hero" (video), "dark" or "light"
type NavMode = "hero" | "dark" | "light";
function useNavMode(page: string): NavMode {
  const [mode, setMode] = useState<NavMode>("hero");
  useEffect(() => {
    const probe = 42; // middle of the menu bar
    const fn = () => {
      const els = document.querySelectorAll<HTMLElement>("[data-bg]");
      let found: NavMode = "light";
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.top <= probe && r.bottom > probe) { found = el.dataset.bg as NavMode; break; }
      }
      setMode(found);
    };
    fn();
    const t = window.setTimeout(fn, 400);
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => { window.clearTimeout(t); window.removeEventListener("scroll", fn); window.removeEventListener("resize", fn); };
  }, [page]);
  return mode;
}

function setMeta(attr: string, key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", content);
}

// Keep the head tags in step with the page shown (the build already ships them for every address)
function applyHead(m: Seo, ld: object[]) {
  const url = SITE_ORIGIN + m.path;
  document.documentElement.lang = m.lang ?? "en";
  setMeta("property", "og:locale", m.locale ?? "en_US");
  setMeta("name", "robots", m.noindex ? "noindex" : "index, follow");
  let el = document.getElementById("page-jsonld");
  if (!el) { el = document.createElement("script"); el.id = "page-jsonld"; el.setAttribute("type", "application/ld+json"); document.head.appendChild(el); }
  el.textContent = JSON.stringify(ld);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(link => link.remove());
  for (const alternate of m.alternates ?? []) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = alternate.lang;
    link.href = SITE_ORIGIN + alternate.path;
    document.head.append(link);
  }
  for (const [dimension, size] of [["width", "1200"], ["height", "630"]]) {
    const key = "og:image:" + dimension;
    if (m.image.endsWith("/assets/og-cover.jpg")) setMeta("property", key, size);
    else document.head.querySelector(`meta[property="${key}"]`)?.remove();
  }
  document.title = m.title;
  setMeta("name", "description", m.description);
  setMeta("property", "og:title", m.title);
  setMeta("property", "og:description", m.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", m.image);
  setMeta("name", "twitter:title", m.title);
  setMeta("name", "twitter:description", m.description);
  setMeta("name", "twitter:image", m.image);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
}

export default function App({ initialPath }: { initialPath?: string }) {
  const c = C;
  const [initial] = useState<Route>(() => parsePath(initialPath ?? window.location.pathname));
  const [page, setPage] = useState<Page>(initial.page);
  const [menuOpen, setMenuOpen] = useState(false);
  const [caseId, setCaseId] = useState<string | null>(initial.caseId);
  const [reelOpen, setReelOpen] = useState(false);
  const reelDialog = useDialogFocus(reelOpen);
  useEffect(() => {
    if (!reelOpen) return;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setReelOpen(false); };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [reelOpen]);
  const navMode = useNavMode(page);
  const [fading, setFading] = useState(false);
  useSectionPaging(true);

  // Address bar + head tags follow the page and the open case
  useEffect(() => {
    const r: Route = { page, caseId: DETAIL.includes(page) ? caseId : null };
    applyHead(seoFor(r), jsonLdFor(r));
    const path = routePath(r);
    if (window.location.pathname !== path) {
      try { history.pushState(r, "", path); } catch (_) {}
    }
    trackPageView(path, document.title);
  }, [page, caseId]);

  // Coming in on /#services etc.: jump straight to that section once
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || initial.page === "careers") return;
    let cancelled = false;
    const align = () => {
      if (cancelled || location.hash.slice(1) !== id) return;
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" as ScrollBehavior });
    };
    const frame = requestAnimationFrame(() => {
      align();
      document.fonts.ready.then(align);
    });
    const stop = () => { cancelled = true; };
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    events.forEach(event => window.addEventListener(event, stop, { once: true }));
    return () => {
      stop();
      cancelAnimationFrame(frame);
      events.forEach(event => window.removeEventListener(event, stop));
    };
  }, []);

  // Every page change starts at the top, instantly (not with the smooth-scroll animation)
  useEffect(() => {
    const role = page === "careers" && document.getElementById(location.hash.slice(1));
    if (role) role.scrollIntoView({behavior:"instant"});
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [page, caseId]);

  // Slide-in animation and scroll snapping on both pages
  useEffect(() => {
    const snapClass = "snap";
    if (snapClass) document.documentElement.classList.add(snapClass);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-in"); });
    }, { threshold: 0.15 });
    document.querySelectorAll(".slide-anim").forEach((el) => io.observe(el));
    return () => { if (snapClass) document.documentElement.classList.remove(snapClass); io.disconnect(); };
  }, [page, caseId]);

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const r = (e.state as Route | null) ?? parsePath(window.location.pathname);
      setPage(r.page);
      setCaseId(r.caseId);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Fade the page out, swap it, fade the new one in
  const switchPage = (p: Page, after?: () => void, nextCase: string | null = null) => {
    setMenuOpen(false);
    if (p === page && (!DETAIL.includes(p) || nextCase === caseId)) { after?.(); return; }
    setFading(true);
    window.setTimeout(() => {
      setPage(p);
      setCaseId(DETAIL.includes(p) ? nextCase : null);
      requestAnimationFrame(() => requestAnimationFrame(() => { setFading(false); after?.(); }));
    }, 260);
  };
  const goPage = (p: Page) => switchPage(p, () => {
    if (p === "home") window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  });

  const openCases = () => goPage("portfolio");
  const openCase = (id: string) => switchPage("case", undefined, id);
  // Links keep real addresses for crawlers; clicks are handled in-page
  const linkClick = (fn: () => void) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
    e.preventDefault(); fn();
  };

  const goto = (id: string) => {
    const scroll = (instant = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY;
      if (instant) window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
      else animateScrollTo(y);
    };
    if (page !== "home") switchPage("home", () => scroll(true));
    else { setMenuOpen(false); scroll(); }
  };

  // Open any address inside the app: "/services/gala-dinners", "/#services", "/thank-you"…
  const go = (path: string) => {
    const [pathname, hash] = path.split("#");
    if (!pathname || pathname === "/") { if (hash) { goto(hash); return; } goPage("home"); return; }
    const r = parsePath(pathname);
    // "/ru#cases": open the page, then jump to the section
    switchPage(r.page, hash ? () => {
      const el = document.getElementById(hash);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" as ScrollBehavior });
    } : undefined, r.caseId);
  };
  const toContact = () => {
    const el = document.getElementById("contact");
    if (el) animateScrollTo(el.getBoundingClientRect().top + window.scrollY);
  };
  const nav: NavProps = { c, go, linkClick, toContact };
  // Russian / Italian landing page on screen, if any; its menu links scroll within the page
  const found = page === "market" && caseId ? marketPage(caseId) : undefined;
  const market = found?.m;
  const localPage = found?.page;
  // Language links (menu and footer): the same page in each language when it exists, otherwise that language's home
  const alts = seoFor({ page, caseId }).alternates ?? [];
  const langs = [{ lang: "en", code: "EN", name: "English", path: "/" }, ...MARKETS.map((mk) => ({ lang: mk.lang, code: mk.lang.toUpperCase(), name: mk.langName, path: mk.path }))]
    .map((l) => ({ ...l, path: alts.find((a) => a.lang === l.lang)?.path ?? l.path }));
  const currentLang = market?.lang ?? "en";
  const scrollToId = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) animateScrollTo(el.getBoundingClientRect().top + window.scrollY);
  };

  // The brief form sends people to /thank-you after a successful send (counted as a conversion)
  useEffect(() => {
    const onNav = (e: Event) => go((e as CustomEvent<string>).detail);
    window.addEventListener("stagency:navigate", onNav);
    return () => window.removeEventListener("stagency:navigate", onNav);
  });

  // Count clicks on email, phone, WhatsApp, Telegram and WeChat as contact conversions
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("a, button") as HTMLElement | null;
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      if (el.dataset.application) return trackApplicationClick(el.dataset.application);
      const method = href.startsWith("mailto:") ? "email" : href.startsWith("tel:") ? "phone"
        : href.includes("wa.me") ? "whatsapp" : href.includes("t.me") ? "telegram"
        : el.dataset.contact === "wechat" ? "wechat" : null;
      if (method) trackContactClick(method);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const visibleCases = c.cases.items;

  return (
    <div className="bg-white text-black">
      <NavBar c={c} mode={navMode} menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        go={go} goto={goto} goPage={goPage} current={routePath({ page, caseId })} scrollTo={scrollToId}
        langs={langs} currentLang={currentLang}
        local={market ? {
          base: market.path,
          links: [
            { label: market.nav.about, id: "about" }, { label: market.nav.services, id: "services" },
            { label: market.nav.cases, id: "cases" }, { label: market.nav.cities, id: "cities" }, { label: market.nav.faq, id: "faq" },
          ],
          cta: market.nav.cta,
        } : undefined} />

      <a href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-black focus:text-white">
        Skip to content
      </a>

      {reelOpen && c.hero.reel.url && (
        <div ref={reelDialog} className="reel-in fixed inset-0 z-[300] bg-black/95 flex items-center justify-center p-4 lg:p-10" role="dialog" aria-modal="true" aria-label={c.hero.reel.label}
          onClick={() => setReelOpen(false)}>
          <button onClick={() => setReelOpen(false)} className="absolute top-5 right-5 lg:top-7 lg:right-7 w-11 h-11 flex items-center justify-center bg-white text-black hover:bg-[color:var(--signal)] transition-colors" aria-label="Close promo video">
            <X size={20} />
          </button>
          <video src={c.hero.reel.url} poster={c.hero.reel.poster} controls autoPlay playsInline
            className="cut-lg w-full max-w-6xl max-h-[82vh] aspect-video bg-black" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <div className="transition-[opacity,transform] duration-[260ms] ease-out"
        style={{ opacity: fading ? 0 : 1, transform: fading ? "translateY(12px)" : "none" }}>
      {/* ── PORTFOLIO PAGE ─────────────────────────────── */}
      {page === "portfolio" && (
        <main id="main-content">
          <section data-bg="dark" className="bg-black text-white pt-28 lg:pt-32 pb-8 lg:pb-10 px-6 lg:px-20" style={{ scrollSnapAlign: "start end" }}>
            <div className="max-w-[1360px] mx-auto">
              <TitleRow as="h1" title={c.portfolioPage.headline} size="clamp(2.2rem, 4.4vw, 4.2rem)" intro={c.portfolioPage.sub} dark />
            </div>
          </section>
          <section data-bg="light" data-step data-free className="px-6 lg:px-20 pt-6 lg:pt-8 pb-4" style={{ scrollSnapAlign: "start end" }} aria-label="Projects">
            <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleCases.map((item) => (
                <div key={item.id} className="h-[300px] lg:h-[34svh] lg:min-h-[280px]">
                  <CaseCard {...item} src={IMGS.getProject(item.id)?.preview || ""} video={IMGS.getProject(item.id)?.video} href={casePath(item.id)} onClick={linkClick(() => openCase(item.id))} />
                </div>
              ))}
            </div>
          </section>
          <EndingSection c={c} dark />
        </main>
      )}

      {/* ── TEAM PAGE ──────────────────────────────────── */}
      {page === "careers" && <Careers />}
      {page === "team" && <TeamPage c={c} nav={nav} />}

      {/* ── SERVICES, CITIES, EVENT SUPPORT, GUIDES ────── */}
      {page === "services" && <ServicesHubPage nav={nav} />}
      {page === "service" && caseId && <ServicePage key={caseId} id={caseId} nav={nav} />}
      {page === "city" && caseId && <CityPage key={caseId} id={caseId} nav={nav} />}
      {page === "support" && <SupportPage nav={nav} />}
      {page === "guides" && <GuidesHubPage nav={nav} />}
      {page === "guide" && caseId && <GuidePage key={caseId} id={caseId} nav={nav} />}
      {page === "venues" && <VenuesHubPage nav={nav} />}
      {page === "venue" && caseId && <VenueCityPage key={caseId} id={caseId} nav={nav} />}
      {page === "thanks" && <ThanksPage nav={nav} />}

      {/* ── RUSSIAN AND ITALIAN LANDING PAGES ──────────── */}
      {page === "market" && market && !localPage && (
        <MarketPage key={market.lang} c={c} m={market} onPromo={() => c.hero.reel.url && setReelOpen(true)}
          linkClick={linkClick} go={go} openCases={openCases} />
      )}
      {page === "market" && market && localPage && (
        <LocalPageView key={caseId} c={c} m={market} page={localPage} go={go} linkClick={linkClick} />
      )}

      {/* ── CASE PAGE ──────────────────────────────────── */}
      {page === "case" && caseId && (
        <CasePage key={caseId} c={c} id={caseId} openCase={openCase} openCases={openCases} go={go} linkClick={linkClick} />
      )}

      {/* ── HOME PAGE ──────────────────────────────────── */}
      {page === "home" && (
        <main id="main-content">

          {/* Welcome */}
          <section data-bg="hero" className="relative h-[100svh] min-h-[560px] bg-black overflow-hidden flex items-center justify-center text-center" style={{ scrollSnapAlign: "start" }}>
            <div className="absolute inset-0">
              <div className="absolute inset-0" style={{ filter: "saturate(1.35) contrast(1.06) brightness(1.08)" }}>
                <VideoBg src={VIDEOS.home.src} mobileSrc={VIDEOS.home.mobileSrc} poster={VIDEOS.home.poster} />
              </div>
              {/* Light edge shading only, so the nav and bottom links stay readable */}
              <div className="absolute inset-x-0 top-0 h-32" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0))" }} />
              <div className="absolute inset-x-0 bottom-0 h-28" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0))" }} />
            </div>

            {/* Centre: the full logo lockup (with "by New Imagination…") and the slogan, with clear air between them */}
            <div className="relative z-10 flex flex-col items-center justify-center px-5 pt-[72px] lg:pt-[84px] pb-[206px] lg:pb-[110px] h-full">
              <div style={{ width: "min(500px, 78vw)", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.4)) drop-shadow(0 2px 8px rgba(0,0,0,0.22))" }}>
                <div className="hero-logo m-0">
                  <img src="/assets/stagency-logo-hero.webp" alt="Stagency China by New Imagination DMC Group China"
                    width={1000} height={512} className="block w-full h-auto" />
                </div>
                <FitText text={c.hero.slogan} className="hero-in d-3 display text-white mt-9 lg:mt-12 text-center" />
              </div>
            </div>

            {/* Bottom line: what we do on the left, the promo button on the right (the site's usual place for orange buttons) */}
            <div className="absolute bottom-0 inset-x-0 z-10 px-6 lg:px-20 hero-in d-5">
              <div className="max-w-[1360px] mx-auto border-t border-white/25 py-5 lg:py-6 flex flex-col items-center sm:flex-row sm:justify-between gap-4 sm:gap-8 text-center sm:text-left">
                <div className="min-w-0">
                  <h1 className="text-white text-[17px] sm:text-[20px] lg:text-[26px] font-bold leading-snug text-balance m-0">{c.homeSeo.h1}</h1>
                  <p className="mt-1 text-white/70 text-[11px] sm:text-[12px] lg:text-[13px] leading-snug text-balance m-0">{c.whatWeDo.heroLine}</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
                  <button type="button" className="btn btn-brand cut-sm !px-4 !py-2.5 !text-[11px] min-h-[44px]" onClick={() => {
                    trackBrief("proposal_click");
                    window.dispatchEvent(new Event("stagency:brief"));
                  }}>Request an Event Proposal</button>
                  <a href="/portfolio" onClick={linkClick(() => go("/portfolio"))} className="btn bg-black/80 text-white border border-white hover:bg-black !px-2 sm:!px-4 !py-2.5 !text-[11px] min-h-[44px]">View Our Cases</a>
                  <Placeholder ready={c.hero.reel.ready} label="showreel" compact>
                    <button onClick={() => c.hero.reel.url && setReelOpen(true)}
                      className="btn bg-white text-black hover:bg-[color:var(--signal)] hover:text-white gap-2 min-h-[44px] !px-2 sm:!px-4 !py-2.5 !text-[11px] lg:!text-[12px]">
                      <Play size={11} fill="currentColor" aria-hidden="true" />
                      {c.hero.reel.label}
                    </button>
                  </Placeholder>
                </div>
              </div>
            </div>
          </section>

          {/* Who we are: right after the welcome video, white, with the team photo */}
          <section data-bg="light" id="who-we-are" className="slide slide-anim bg-white text-black px-6 lg:px-20" aria-labelledby="wwa-heading">
            <div className="max-w-[1360px] mx-auto">
              {/* one 4-column grid for the whole section: the photo takes columns 1–2, the text 3–4,
                  so the text lines up with the third advantage below. Slogan top = photo top,
                  button bottom = photo bottom, on the right like the other sections' buttons */}
              <div className="grid lg:grid-cols-4 gap-x-10 gap-y-5">
                <div className="lg:col-span-2 relative cut-lg overflow-hidden bg-zinc-900 h-[clamp(150px,22svh,320px)] lg:h-auto lg:min-h-[clamp(260px,calc(100svh-430px),560px)]">
                  <Picture src={c.whoWeAre.image} alt={c.whoWeAre.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw"
                    className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: "50% 62%" }} />
                </div>
                <div className="lg:col-span-2 flex flex-col">
                  {/* two lines from tablet up, sized from the column width (longer line ≈ 14.7 × the font size);
                      the small negative margin puts the tops of the capitals level with the photo's top edge */}
                  <div style={{ containerType: "inline-size" }}>
                    <h2 id="wwa-heading" className="display whitespace-pre-line sm:whitespace-pre lg:-mt-[0.13em] text-[clamp(1.6rem,7vw,2.4rem)] sm:text-[length:min(3.5rem,6.7cqw)]">
                      {c.whoWeAre.headline}
                    </h2>
                  </div>
                  <p className="mt-3 lg:mt-6 xl:mt-7 text-[13px] lg:text-[15px] xl:text-[17px] leading-relaxed text-black/75">
                    {c.whoWeAre.lead.split(c.whoWeAre.leadLink)[0]}
                    <a href={c.newImaginationUrl} target="_blank" rel="noopener noreferrer"
                      className="text-black underline decoration-[color:var(--signal)] decoration-2 underline-offset-4 hover:text-[color:var(--signal)] transition-colors">
                      {c.whoWeAre.leadLink}
                    </a>
                    {c.whoWeAre.lead.split(c.whoWeAre.leadLink)[1]}
                  </p>
                  <div className="self-end mt-4 lg:mt-auto lg:pt-6">
                    <a href="/team" onClick={linkClick(() => goPage("team"))}
                      className="btn btn-brand cut-sm !py-2.5 lg:!py-3.5 !text-[12px] lg:!text-[13px]">{c.team.meetLabel}</a>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 lg:gap-x-10 gap-y-4 lg:gap-y-10 mt-[clamp(1.25rem,6svh,4.5rem)]">
                {c.whoWeAre.advantages.map((a, i) => (
                  <div key={a.title} className="pt-3 lg:pt-5 relative">
                    <div className={`absolute top-0 left-0 right-0 h-[2px] ${i === 0 ? "bg-brand" : "bg-black/20"}`} />
                    <h3 className="text-[13px] sm:text-[15px] lg:text-[18px] font-bold leading-tight">{a.title}</h3>
                    <p className="text-[11px] sm:text-[13px] leading-relaxed text-black/60">{a.short}</p>
                    {"links" in a && a.links && (
                      <p className="mt-1 lg:mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] sm:text-[13px] font-bold">
                        {a.links.map((l) => (
                          <a key={l.path} href={l.path} hrefLang={l.lang} lang={l.lang} onClick={linkClick(() => go(l.path))}
                            className="underline underline-offset-4 decoration-[color:var(--signal)] hover:text-[color:var(--signal)] transition-colors">{l.label}</a>
                        ))}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>


          {/* What we do */}
          <section data-bg="dark" id="what-we-do" className="slide slide-anim bg-black text-white px-6 lg:px-20" aria-labelledby="wwd-heading">
            <div className="max-w-[1360px] mx-auto">
              <SectionHeading light className="mb-[clamp(1rem,4svh,3.5rem)]"><span id="wwd-heading">{c.whatWeDo.headline}</span></SectionHeading>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
                {c.whatWeDo.items.map((item) => (
                  <article key={item.title}>
                    <a href={servicePath(item.service)} onClick={linkClick(() => go(servicePath(item.service)))} aria-label={`${item.title}: our ${item.title.toLowerCase()} service`}
                      className="group block relative overflow-hidden bg-zinc-800 cut-md h-[clamp(125px,calc((100svh-360px)/2),310px)] lg:h-[clamp(200px,calc(100svh-400px),480px)]">
                      <Picture src={item.image} alt={item.alt} sizes="(min-width: 1024px) 25vw, 50vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                      {/* even shade so the centred title reads on any photo */}
                      <div className="absolute inset-0 bg-black/35 transition-colors duration-300 group-hover:bg-black/25" />
                      <h3 className="display absolute inset-0 flex items-center justify-center text-center px-1 text-white text-balance"
                        style={{ fontSize: "clamp(0.75rem, 3.35vw, 1.65rem)" }}><span className="lg:text-[clamp(1rem,1.46vw,1.45rem)]" style={{ display: "block", textShadow: "0 1px 12px rgba(0,0,0,0.35)" }}>
                        {item.title}</span>
                      </h3>
                      <span className="absolute bottom-0 left-[76px] right-0 h-[4px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>

              <div className="mt-[clamp(1rem,4svh,3.5rem)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5">
                <p className="text-[17px] lg:text-[18px] font-bold" style={{ letterSpacing: "-0.01em" }}>{c.whatWeDo.extra.title}</p>
                <a href="/#contact" onClick={linkClick(() => goto("contact"))} className="btn btn-brand cut-sm shrink-0 self-start sm:self-auto">{c.whatWeDo.extra.cta}</a>
              </div>
            </div>
          </section>

          {/* Cases */}
          <section data-bg="light" id="cases" className="slide slide-anim bg-white text-black px-6 lg:px-20" aria-labelledby="cases-heading">
            <div className="max-w-[1360px] mx-auto">
              <div className="flex flex-row items-end justify-between gap-4 mb-[clamp(1rem,4svh,3.5rem)]">
                <SectionHeading><span id="cases-heading">{c.cases.headline}</span></SectionHeading>
                <a href="/portfolio" onClick={linkClick(openCases)} className="btn btn-brand cut-sm shrink-0 !py-3 lg:!py-3.5 !text-[12px] lg:!text-[13px]">
                  {c.cases.cta}
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[clamp(100px,calc((100svh-300px)/3),260px)] sm:auto-rows-[clamp(150px,calc((100svh-380px)/2),300px)] gap-3 lg:gap-6">
                {c.cases.items.slice(0, 3).map((item, i) => (
                  <div key={item.id} className={`[&>a]:min-h-0 ${i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}`}>
                    <CaseCard {...item} large={i === 0} src={IMGS.getProject(item.id)?.preview || ""} video={IMGS.getProject(item.id)?.video}
                      href={casePath(item.id)} onClick={linkClick(() => openCase(item.id))} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Services */}
          <section data-bg="dark" id="services" className="slide slide-anim bg-black text-white px-6 lg:px-20" aria-labelledby="svc-heading">
            <div className="max-w-[1360px] mx-auto">
              <div className="flex flex-col items-start min-[420px]:flex-row min-[420px]:items-end justify-between gap-3 sm:gap-4 mb-[clamp(1rem,4svh,3.5rem)]">
                <SectionHeading light className="min-w-0"><span id="svc-heading">{c.services.headline}</span></SectionHeading>
                <a href="/services" onClick={linkClick(() => go("/services"))} className="btn btn-brand cut-sm shrink-0 !py-3 lg:!py-3.5 !text-[12px] lg:!text-[13px] max-sm:!px-4">{c.services.cta}</a>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-10 gap-y-3 lg:gap-y-12">
                {c.services.groups.map((g) => (
                  <div key={g.title} className="border-t-2 border-white/40 pt-2 lg:pt-6">
                    <h3 className="font-bold leading-tight mb-1 lg:mb-5 min-h-[2.5em]" style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.6rem)", letterSpacing: "-0.008em" }}>
                      {g.title}
                    </h3>
                    <ul>
                      {g.items.map((it) => (
                        <li key={it.name} className="py-[1.5px] lg:py-1.5 text-[10.5px] sm:text-[13px] lg:text-[14px] leading-tight lg:leading-snug text-white/75">{it.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* for requests the list doesn't cover: same row as under What we do */}
              <div className="mt-5 lg:mt-[clamp(0.75rem,3svh,3.5rem)] lg:[@media(max-height:760px)]:mt-3 flex flex-row items-center justify-between gap-4 sm:gap-5">
                <p className="text-[13px] sm:text-[17px] lg:text-[18px] font-bold leading-snug" style={{ letterSpacing: "-0.01em" }}>{c.services.extra.title}</p>
                <a href="/#contact" onClick={linkClick(() => goto("contact"))} className="btn btn-brand cut-sm shrink-0 max-sm:!px-4 max-sm:!py-3 max-sm:!text-[12px] [@media(max-height:760px)]:!py-3">{c.services.extra.cta}</a>
              </div>
            </div>
          </section>

          {/* Clients */}
          <Placeholder ready={c.clients.ready} label="client logos">
            <section className="px-6 lg:px-20 pt-24 lg:pt-32" aria-labelledby="clients-heading">
              <div className="max-w-[1360px] mx-auto">
                <h2 id="clients-heading" className="display mb-10" style={{ fontSize: "clamp(2rem, 4vw, 3.4rem)" }}>{c.clients.headline}</h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {c.clients.logos.map((l, i) => (
                    <li key={l.name + i} className="h-28 flex items-center justify-center px-6" style={{ backgroundColor: "var(--concrete)" }}>
                      {l.src
                        ? <img src={l.src} alt={l.name} className="max-h-12 max-w-full object-contain grayscale" loading="lazy" />
                        : <span className="text-[13px] font-bold text-[color:var(--steel)]">{l.name}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Placeholder>


          {/* Event production in China: intro, event support for agencies, cities */}
          <section data-bg="light" id="event-support" className="slide slide-anim bg-white text-black px-6 lg:px-20" aria-labelledby="intro-heading">
            <div className="max-w-[1360px] mx-auto">
              <div className="grid lg:grid-cols-4 gap-x-10 gap-y-6">
                <div className="lg:col-span-2">
                  <h2 id="intro-heading" className="display trim-cap" style={{ fontSize: "clamp(1.6rem, 3vw, 2.8rem)" }}>{c.homeSeo.introTitle}</h2>
                  <p className="mt-5 lg:mt-7 text-[13px] lg:text-[16px] leading-relaxed text-black/75">{c.homeSeo.intro}</p>
                </div>
                <div className="lg:col-span-2 bg-black text-white cut-md p-6 lg:p-10 flex flex-col">
                  <h3 className="font-bold leading-tight" style={{ fontSize: "clamp(1.15rem, 1.8vw, 1.6rem)" }}>{c.homeSeo.support.title}</h3>
                  <p className="mt-3 text-[13px] lg:text-[15px] leading-relaxed text-white/75">{c.homeSeo.support.body}</p>
                  <div className="mt-5 lg:mt-auto lg:pt-6 self-end">
                    <a href={SUPPORT_PATH} onClick={linkClick(() => go(SUPPORT_PATH))} className="btn btn-brand cut-sm !py-3 !text-[12px] lg:!text-[13px]">{c.homeSeo.support.cta}</a>
                  </div>
                </div>
              </div>
              <h3 className="mt-8 lg:mt-14 text-[12px] lg:text-[13px] font-bold text-black/55">{c.homeSeo.citiesTitle}</h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 lg:gap-x-10">
                {CITIES.map((city) => (
                  <li key={city.id}>
                    <a href={cityPath(city.id)} onClick={linkClick(() => go(cityPath(city.id)))}
                      className="group flex items-center justify-between border-t-2 border-black pt-3 pb-1 font-bold hover:text-[color:var(--signal)] transition-colors"
                      style={{ fontSize: "clamp(1rem, 1.6vw, 1.4rem)" }}>
                      <span>Event production in {city.name}</span>
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <ClientFeedback />
          {/* Numbers and questions */}
          <section data-bg="light" id="faq" className="slide slide-anim slide-top bg-white text-black px-6 lg:px-20" aria-labelledby="faq-heading">
            <div className="max-w-[1360px] mx-auto">
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 lg:gap-x-10 gap-y-4">
                {c.stats.items.map((st, i) => (
                  <div key={st.label} className={`flex flex-col border-t-2 pt-3 lg:pt-5 ${i === 0 ? "border-[color:var(--signal)]" : "border-black/25"}`}>
                    <dt className="order-2 mt-1 lg:mt-2 text-[12px] lg:text-[14px] font-bold text-black/65">{st.label}</dt>
                    <dd className="display m-0" style={{ fontSize: "clamp(1.8rem, 4vw, 3.6rem)" }}>{st.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 lg:mt-14 grid lg:grid-cols-4 gap-x-10 gap-y-4">
                <h2 id="faq-heading" className="display trim-cap lg:col-span-2" style={{ fontSize: "clamp(1.6rem, 3vw, 2.8rem)" }}>{c.homeSeo.faqTitle}</h2>
                <div className="lg:col-span-2">
                  <Accordion items={c.homeSeo.faq} />
                </div>
              </div>
            </div>
          </section>

          <PlanningLinks nav={nav} />
          <EndingSection c={c} />
        </main>
      )}

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer id="contacts" data-bg="dark" className="snap-end bg-black text-white border-t border-white/15 px-6 lg:px-20 pt-16 lg:pt-20 pb-10">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-[1.35fr_0.75fr_0.9fr_minmax(330px,1.2fr)]">
            <div>
              {/* logo and slogan share one width */}
              <div className="w-[260px] max-w-full lg:w-[300px]">
                <img src="/assets/stagency-logo-footer.webp" width={640} height={328} loading="lazy" alt="Stagency China by New Imagination DMC Group China" className="w-full h-auto" />
                <FitText text={c.footer.tagline} className="mt-5 font-bold" />
              </div>
              <a href={c.newImaginationUrl} target="_blank" rel="noopener noreferrer"
                className="inline-block mt-2 text-[12px] text-white/60 hover:text-white underline underline-offset-4">
                {c.footer.dmc}
              </a>
              <div className="mt-8 empty:hidden">
                <SocialButtons socials={c.footer.socials.links} m={c.footer.messengers} />
              </div>
              {/* EVINTRA member badge (backlink to our EVINTRA profile) */}
              <a href="https://www.evintra.com/ref/1JQUE63W" target="_blank" rel="noopener"
                className="inline-block mt-6 hover:opacity-70 transition-opacity">
                <img src="/assets/evintra-member-white.png" alt="EVINTRA Member" width={213} height={64}
                  loading="lazy" className="block h-7 w-auto border-0" />
              </a>
            </div>
            <nav aria-label="Footer navigation">
              <h2 className="text-[12px] font-bold text-white/65 mb-4">Explore</h2>
              <ul className="space-y-2.5">
                {c.nav.explore.map((l) => (
                  <li key={l.path}>
                    <a href={l.path} onClick={linkClick(() => go(l.path))} className="text-[14px] font-bold text-white/85 hover:text-[color:var(--signal)] transition-colors">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services and cities">
              <h2 className="text-[12px] font-bold text-white/65 mb-4">Services</h2>
              <ul className="space-y-2.5">
                {SERVICES.map((sv) => (
                  <li key={sv.id}><a href={servicePath(sv.id)} onClick={linkClick(() => go(servicePath(sv.id)))} className="text-[14px] font-bold text-white/85 hover:text-[color:var(--signal)] transition-colors">{sv.name}</a></li>
                ))}
                <li><a href={SUPPORT_PATH} onClick={linkClick(() => go(SUPPORT_PATH))} className="text-[14px] font-bold text-white/85 hover:text-[color:var(--signal)] transition-colors">Event support</a></li>
              </ul>
              <h2 className="text-[12px] font-bold text-white/65 mt-8 mb-4">Cities</h2>
              <ul className="space-y-2.5">
                {CITIES.map((ct) => (
                  <li key={ct.id}><a href={cityPath(ct.id)} onClick={linkClick(() => go(cityPath(ct.id)))} className="text-[14px] font-bold text-white/85 hover:text-[color:var(--signal)] transition-colors">{ct.name}</a></li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="text-[12px] font-bold text-white/65 mb-4">Contact</h2>
              <ul className="space-y-2.5 text-[14px] font-bold" style={{containerType:"inline-size"}}>
                {c.ending.contacts.filter((x) => x.href).map((x) => (
                  <li key={x.label}><a href={x.href} style={{fontSize:"min(14px, 4.15cqi)"}} className="text-white/85 hover:text-[color:var(--signal)] transition-colors whitespace-nowrap">{x.value}</a></li>
                ))}
                <li><WeChatLink m={c.footer.messengers} className="text-white/85 hover:text-[color:var(--signal)] transition-colors font-bold">WeChat: scan our QR code</WeChatLink></li>
              </ul>
              <p className="mt-4 text-[12px] text-white/65 leading-relaxed max-w-[34ch]">{c.ending.contacts.find((x) => x.label === "Office")?.value}</p>
            </div>
          </div>
          <div className="mt-16 pt-6 border-t border-white/15 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-[12px] text-white/65">{c.footer.legal}</p>
            {/* language versions: English site, Russian and Italian landing pages */}
            <ul className="flex gap-4 text-[12px] font-bold" aria-label="Languages">
              {langs.map((l) => (
                <li key={l.lang}>
                  <a href={l.path} hrefLang={l.lang} lang={l.lang} onClick={linkClick(() => go(l.path))}
                    className={`transition-colors hover:text-[color:var(--signal)] ${currentLang === l.lang ? "text-white" : "text-white/65"}`}>{l.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
