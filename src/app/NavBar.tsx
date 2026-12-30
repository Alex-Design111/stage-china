import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Page, ContentType } from "./content";
import { CITIES } from "./seo/cities";
import { cityPath } from "./routes";
import { animateScrollTo } from "./smoothScroll";

interface NavBarProps {
  c: ContentType;
  /** background under the menu: video hero, dark section or light section */
  mode: "hero" | "dark" | "light";
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  go: (path: string) => void;
  goto: (id: string) => void;
  goPage: (p: Page) => void;
  /** address of the page on screen, for marking the current menu item */
  current: string;
  /** scroll to a section of the page on screen */
  scrollTo: (id: string) => void;
  /** Russian / Italian pages: their own menu (sections of the language's home page) and button text */
  local?: { base: string; links: { label: string; id: string }[]; cta: string };
  /** language versions of the page on screen */
  langs: { lang: string; code: string; path: string }[];
  currentLang: string;
}

// Real links for crawlers; ordinary clicks stay in-page (new-tab clicks still work)
const click = (fn: () => void) => (e: React.MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault(); fn();
};

const CITY_LINKS = [...CITIES.map((ct) => ({ label: ct.name, path: cityPath(ct.id) })), { label: "Event venues", path: "/venues" }];
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
// "Contact" in the top menu scrolls the page on screen down to the footer, which holds every contact
const CONTACT_LABEL: Record<string, string> = { en: "Contact", ru: "Контакты", it: "Contatti" };
const toFooter = () => animateScrollTo(document.documentElement.scrollHeight - window.innerHeight);

// Which menu item the current page belongs to
function isCurrent(path: string, current: string) {
  if (path === "cities") return current.startsWith("/event-production-") || current.startsWith("/venues");
  if (path === "/portfolio") return current === "/portfolio" || current.startsWith("/cases/");
  if (path === "/services") return current === "/services" || current.startsWith("/services/");
  return current === path;
}

const LINK = "text-[13px] font-bold text-inherit hover:text-[color:var(--signal)] transition-colors whitespace-nowrap";
// Thin line under the menu item of the page on screen
const Current = ({ on }: { on: boolean }) => (
  <span aria-hidden="true" className="absolute left-0 right-0 -bottom-1.5 h-[2px] bg-current origin-left transition-transform duration-300"
    style={{ transform: on ? "scaleX(1)" : "scaleX(0)", transitionTimingFunction: EASE }} />
);

// ── Cities drop-down (desktop) ───────────────────────────
// Opens on hover with a mouse, on click/tap, and from the keyboard. The panel floats under the bar,
// in the bar's own colours, so nothing on the page moves.
function CitiesMenu({ label, panelBg, ink, go, active }: {
  label: string; panelBg: string; ink: string; go: (path: string) => void; active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const show = () => { window.clearTimeout(timer.current); setOpen(true); };
  // short delay, so moving the pointer from the word to the panel doesn't close it
  const hide = (delay = 160) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(false), delay); };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div ref={wrap} className="relative"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") show(); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") hide(); }}
      onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) hide(0); }}>
      <button ref={btn} type="button" aria-expanded={open} aria-controls="cities-menu"
        onClick={() => (open ? setOpen(false) : show())}
        className={`${LINK} relative flex items-center gap-1.5`}>
        {label}
        <ChevronDown size={14} strokeWidth={2.5} aria-hidden="true"
          className="transition-transform duration-300" style={{ transform: open ? "rotate(180deg)" : "none", transitionTimingFunction: EASE }} />
        <Current on={active} />
      </button>
      {/* the padding bridges the gap between the word and the bottom of the bar */}
      <div id="cities-menu"
        className="absolute left-[-1.5rem] top-full pt-[32px]"
        style={{
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0)" : "translateY(-6px)",
          visibility: open ? "visible" : "hidden",
          pointerEvents: open ? "auto" : "none",
          transition: open
            ? `opacity 220ms ${EASE}, transform 220ms ${EASE}, visibility 0s`
            : `opacity 160ms ease-out, transform 160ms ease-out, visibility 0s linear 160ms`,
        }}>
        <ul className="min-w-[250px] py-3" style={{ backgroundColor: panelBg, color: ink }}>
          {CITY_LINKS.map((l) => (
            <li key={l.path}>
              <a href={l.path} onClick={click(() => { setOpen(false); go(l.path); })}
                className="block px-6 py-2.5 text-[13px] font-bold whitespace-nowrap hover:text-[color:var(--signal)] focus-visible:text-[color:var(--signal)] transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function NavBar({ c, mode, menuOpen, setMenuOpen, go, goto, goPage, current, scrollTo, local, langs, currentLang }: NavBarProps) {
  // menu links of the language pages: scroll on that language's home page, open it from its inner pages
  const toSection = (id: string) => (local && current !== local.base ? go(`${local.base}#${id}`) : scrollTo(id));
  // Contrast with the section underneath: white section -> black bar, black section -> white bar
  const bar = mode === "hero" ? "transparent" : mode === "light" ? "#000" : "#fff";
  const ink = mode === "dark" ? "#000" : "#fff";
  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia(local ? "(min-width: 80rem)" : "(min-width: 64rem)");
    const closeOnResize = () => { if (desktop.matches) setMenuOpen(false); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
      }
      if (event.key !== "Tab" || !panel.current) return;
      const controls = Array.from(panel.current.querySelectorAll<HTMLElement>("button, a[href]"))
        .filter(el => el.tabIndex >= 0 && el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    closeButton.current?.focus({preventScroll:true});
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", closeOnResize);
      opener.current?.focus({preventScroll:true});
    };
  }, [menuOpen, !!local, setMenuOpen]);

  const [citiesOpen, setCitiesOpen] = useState(false);
  useEffect(() => { if (!menuOpen) setCitiesOpen(false); }, [menuOpen]);

  return (
    <>
      <nav aria-label="Main navigation"
        className="fixed top-0 inset-x-0 z-50 transition-[background-color,color] duration-500 ease-out"
        style={{ backgroundColor: bar, color: ink }}>
        <div className="px-6 lg:px-20"><div className="max-w-[1360px] mx-auto flex items-center justify-between gap-6 h-[72px] lg:h-[84px]">
          <a href={local ? local.base : "/"} onClick={click(() => (local ? (current === local.base ? animateScrollTo(0) : go(local.base)) : goPage("home")))} className="shrink-0 flex items-center"
            aria-label="Stagency China, home">
            <img src="/assets/stagency-logo-nav.webp" alt="Stagency China by New Imagination DMC Group China"
              width={360} height={160} {...{ fetchpriority: "high" }} className="h-10 lg:h-12 w-auto" />
          </a>

          {local ? (
            <div className="hidden xl:flex items-center gap-5 2xl:gap-9">
              {local.links.map((l) => (
                <a key={l.id} href={`${local.base}#${l.id}`} onClick={click(() => toSection(l.id))} className={LINK}>{l.label}</a>
              ))}
              <ul className="flex items-center gap-3 text-[12px] font-bold" aria-label="Languages">
                {langs.map((g) => (
                  <li key={g.code}>
                    <a href={g.path} hrefLang={g.lang} onClick={click(() => go(g.path))} aria-current={currentLang === g.lang ? "true" : undefined}
                      className={`transition-colors hover:text-[color:var(--signal)] ${currentLang === g.lang ? "" : "opacity-55"}`}>{g.code}</a>
                  </li>
                ))}
              </ul>
              <a href="#contacts" onClick={click(toFooter)} className={LINK}>{CONTACT_LABEL[currentLang] ?? CONTACT_LABEL.en}</a>
              <a href="#contact" onClick={click(() => scrollTo("contact"))} className="btn btn-brand cut-sm !py-3 !text-[12px] whitespace-nowrap">
                {local.cta}
              </a>
            </div>
          ) : (
          <div className="hidden lg:flex items-center gap-6 xl:gap-9">
            {c.nav.links.map((l) => l.path === "cities" ? (
              <CitiesMenu key={l.path} label={l.label} go={go} active={isCurrent(l.path, current)}
                panelBg={mode === "dark" ? "#fff" : "#000"} ink={ink} />
            ) : (
              <a key={l.path} href={l.path} onClick={click(() => go(l.path))}
                aria-current={isCurrent(l.path, current) ? "page" : undefined} className={`${LINK} relative`}>
                {l.label}
                <Current on={isCurrent(l.path, current)} />
              </a>
            ))}
            <a href="#contacts" onClick={click(toFooter)} className={LINK}>{CONTACT_LABEL[currentLang] ?? CONTACT_LABEL.en}</a>
            <a href="/#contact" onClick={click(() => goto("contact"))} className="btn btn-brand cut-sm !py-3 !text-[12px] whitespace-nowrap">
              {c.nav.cta}
            </a>
          </div>
          )}

          <button ref={opener} aria-controls="mobile-menu" aria-expanded={menuOpen}
            className={`${local ? "xl:hidden" : "lg:hidden"} w-11 h-11 flex items-center justify-center text-inherit`}
            onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={26} />
          </button>
        </div></div>
      </nav>

      <div id="mobile-menu" ref={panel} role="dialog" aria-modal="true" aria-label="Navigation" {...(menuOpen ? {} : { inert: "" })} className="fixed inset-0 z-[100] flex flex-col bg-black px-5 pt-4 pb-8 overflow-y-auto transition-opacity duration-300"
        style={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none" }}
        aria-hidden={!menuOpen}>
        <div className="flex justify-between items-center h-[56px] mb-10 shrink-0">
          <img src="/assets/stagency-logo-nav.webp" width={360} height={160} alt="" className="h-10 w-auto" />
          <button ref={closeButton} onClick={() => setMenuOpen(false)} className="w-11 h-11 flex items-center justify-center text-white" aria-label="Close menu">
            <X size={26} />
          </button>
        </div>
        <nav className="flex flex-col gap-3" aria-label="Menu">
          {local && local.links.map((l) => (
            <a key={l.id} href={`${local.base}#${l.id}`} onClick={click(() => toSection(l.id))}
              className="display text-left text-white hover:text-[color:var(--signal)] transition-colors"
              style={{ fontSize: "clamp(1.9rem, 8.5vw, 2.8rem)" }}>
              {l.label}
            </a>
          ))}
          {!local && c.nav.links.map((l) => l.path === "cities" ? (
            <div key={l.path}>
              <button type="button" aria-expanded={citiesOpen} aria-controls="m-cities" onClick={() => setCitiesOpen((v) => !v)}
                className="display text-left text-white hover:text-[color:var(--signal)] transition-colors flex items-center gap-3"
                style={{ fontSize: "clamp(1.9rem, 8.5vw, 2.8rem)" }}>
                {l.label}
                <ChevronDown aria-hidden="true" className="w-[0.6em] h-[0.6em] transition-transform duration-300"
                  strokeWidth={3} style={{ transform: citiesOpen ? "rotate(180deg)" : "none", transitionTimingFunction: EASE }} />
              </button>
              {/* grows smoothly from zero height */}
              <div id="m-cities" className="grid transition-[grid-template-rows,opacity] duration-300"
                style={{ gridTemplateRows: citiesOpen ? "1fr" : "0fr", opacity: citiesOpen ? 1 : 0, transitionTimingFunction: EASE }}>
                <div className="overflow-hidden">
                  <ul className="pt-2 pb-1">
                    {CITY_LINKS.map((ct) => (
                      <li key={ct.path}>
                        <a href={ct.path} tabIndex={citiesOpen ? 0 : -1} onClick={click(() => go(ct.path))}
                          className="block py-1.5 text-[16px] font-bold text-white/80 hover:text-[color:var(--signal)] transition-colors">
                          {ct.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <a key={l.path} href={l.path} onClick={click(() => go(l.path))}
              aria-current={isCurrent(l.path, current) ? "page" : undefined}
              className="display text-left text-white hover:text-[color:var(--signal)] transition-colors"
              style={{ fontSize: "clamp(1.9rem, 8.5vw, 2.8rem)" }}>
              {l.label}
            </a>
          ))}
          <a href="#contacts" onClick={click(() => { setMenuOpen(false); setTimeout(toFooter, 50); })}
            className="display text-left text-white hover:text-[color:var(--signal)] transition-colors"
            style={{ fontSize: "clamp(1.9rem, 8.5vw, 2.8rem)" }}>
            {CONTACT_LABEL[currentLang] ?? CONTACT_LABEL.en}
          </a>
        </nav>
        <ul className="mt-auto pt-8 mb-4 flex gap-5 text-[14px] font-bold" aria-label="Languages">
          {langs.map((g) => (
            <li key={g.code}>
              <a href={g.path} hrefLang={g.lang} onClick={click(() => go(g.path))}
                className={currentLang === g.lang ? "text-white" : "text-white/50 hover:text-white"}>{g.code}</a>
            </li>
          ))}
        </ul>
        <ul className="mb-5 flex gap-3">
          {c.footer.socials.links.map((sl) => (
            <li key={sl.name}>
              <a href={sl.url} target="_blank" rel="noopener noreferrer" aria-label={`Stagency China on ${sl.name}`}
                className="inline-block px-3.5 py-2 text-[12px] font-bold bg-white text-black">{sl.name}</a>
            </li>
          ))}
        </ul>
        <a href={local ? "#contact" : "/#contact"} onClick={click(() => (local ? scrollTo("contact") : goto("contact")))} className="btn btn-brand cut-sm w-full !py-5 shrink-0">
          {local ? local.cta : c.nav.cta}
        </a>
      </div>
    </>
  );
}
