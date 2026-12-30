import { useDialogFocus } from "./useDialogFocus";
import { createPortal } from "react-dom";
import { useState, useEffect, useLayoutEffect, useRef, useCallback, type ReactNode, type CSSProperties } from "react";
import { trackBrief } from "./analytics";
import { BriefForm, type FormText, type FormHints } from "./BriefForm";
import { IMAGE_SIZES } from "./imageSizes";
import { BRAND_ICONS } from "./brandIcons";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { ContentType, CaseItem } from "./content";

// useLayoutEffect in the browser, a no-op-safe useEffect during the build-time render
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ── Placeholder sections ─────────────────────────────────
// Content marked ready: false in content.ts shows with an orange outline in
// `npm run dev` and is left out of the production build entirely.
// Placeholders show only in `npm run dev` AND when the URL ends with ?placeholders
export const IS_DEV = import.meta.env.DEV && typeof window !== "undefined" && new URLSearchParams(window.location.search).has("placeholders");

export function Placeholder({ ready, label, children, compact = false }: {
  ready: boolean; label: string; children: ReactNode; compact?: boolean;
}) {
  if (ready) return <>{children}</>;
  if (!IS_DEV) return null;
  return (
    <div className="relative" style={{ outline: "2px dashed var(--signal)", outlineOffset: compact ? "4px" : "-8px" }}>
      <div className={`absolute z-20 bg-[color:var(--signal)] text-black font-bold ${compact ? "-top-7 left-0 text-[11px] px-1.5 py-0.5" : "top-4 right-4 text-[12px] px-2.5 py-1.5 max-w-[280px]"}`}>
        Placeholder: {label}{compact ? "" : ". Hidden on the live site until filled in."}
      </div>
      {children}
    </div>
  );
}

// ── Looping background video ─────────────────────────────
// Poster paints instantly; the video source is attached after first paint,
// plays muted + looped, and stays on the poster if it can't load or the
// visitor prefers reduced motion.
export function VideoBg({ src, mobileSrc, poster }: { src: string; mobileSrc?: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const net = (navigator as Navigator & {connection?: {saveData?: boolean; effectiveType?: string}}).connection;
    if (net?.saveData || net?.effectiveType?.includes("2g")) return;
    const compact = window.matchMedia("(max-width: 767px)").matches || net?.effectiveType === "3g";
    const file = compact && mobileSrc ? mobileSrc : src;
    let visible = false;
    let pending = 0;
    const sync = () => {
      window.clearTimeout(pending);
      if (!visible || document.hidden || motion.matches) {
        v.pause();
        if (motion.matches) setReady(false);
        return;
      }
      pending = window.setTimeout(() => {
        if (!v.hasAttribute("src")) v.src = file;
        v.play().catch(() => {});
      }, v.hasAttribute("src") ? 0 : 180);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(v);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.clearTimeout(pending);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      v.pause();
    };
  }, [src, mobileSrc]);

  return (
    <>
      <img src={poster} srcSet={mobileSrc ? poster.replace(".jpg","-800.webp") + " 800w, " + poster.replace(".jpg","-1600.webp") + " 1600w" : undefined} sizes="100vw" alt="" aria-hidden="true" {...{ fetchpriority: "high" }} className="absolute inset-0 w-full h-full object-cover" />
      <video ref={ref} muted loop playsInline preload="none"
        aria-hidden="true" onPlaying={() => setReady(true)} onError={() => setReady(false)}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0 }} />
    </>
  );
}

// ── Text scaled to exactly fill its container's width ───
export function FitText({ text, className = "", style }: { text: string; className?: string; style?: CSSProperties }) {
  const wrap = useRef<HTMLDivElement>(null);
  const span = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);
  useIsoLayoutEffect(() => {
    const fit = () => {
      const w = wrap.current, s = span.current;
      if (!w || !s) return;
      // Scale from the current size, so repeated calls settle instead of looping
      const current = parseFloat(getComputedStyle(s).fontSize) || 100;
      const tw = s.getBoundingClientRect().width;
      if (tw > 0) {
        const next = (current * w.clientWidth) / tw;
        setSize((prev) => (prev && Math.abs(prev - next) < 0.2 ? prev : next));
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (wrap.current) ro.observe(wrap.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [text]);
  return (
    <div ref={wrap} className={className} style={style}>
      <span ref={span} className="inline-block whitespace-nowrap"
        style={{ fontSize: size ? `${size}px` : "100px", letterSpacing: "-0.012em", visibility: size ? "visible" : "hidden" }}>
        {text}
      </span>
    </div>
  );
}

// ── Section heading ──────────────────────────────────────
export function SectionHeading({ children, light = false, className = "" }: {
  children: ReactNode; light?: boolean; className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="display trim-cap"
        style={{ fontSize: "clamp(2.1rem, 4.2vw, 4.1rem)", color: light ? "#fff" : "#000" }}>
        {children}
      </h2>
    </div>
  );
}

// ── Title row ────────────────────────────────────────────
// Big title on the left; description, small notes and the orange button on the right.
// Alignment rule for every page: the tops of the title's capitals line up with the first line
// of the description, and the button (or the last line of text) sits on the title's baseline
// whenever the title is tall enough. With only a button, button bottom = title baseline.
// Turns the first mention of the parent company in a text into a link to its site
const PARTNER = /New Imagination DMC(?: Group)?(?: China)?/;
export function withPartnerLink(text: string): ReactNode {
  const m = PARTNER.exec(text);
  if (!m) return text;
  return (<>{text.slice(0, m.index)}<a href="https://www.newimaginationdmc.com" target="_blank" rel="noopener"
    className="text-current underline decoration-[color:var(--signal)] decoration-2 underline-offset-4 hover:text-[color:var(--signal)] transition-colors">{m[0]}</a>{text.slice(m.index + m[0].length)}</>);
}

export function TitleRow({ title, as: Tag = "h2", id, size, intro, note, action, dark = true, cols = "lg:grid-cols-2", className = "", titleClassName = "" }: {
  title: ReactNode; as?: "h1" | "h2"; id?: string; size: string; intro?: ReactNode; note?: ReactNode; action?: ReactNode;
  dark?: boolean; cols?: string; className?: string; titleClassName?: string;
}) {
  const text = intro || note;
  return (
    <div className={`grid ${cols} gap-x-20 gap-y-5 ${text ? "lg:items-start" : action ? "items-end" : ""} ${className}`}>
      <Tag id={id} className={`display trim-cap min-w-0 [overflow-wrap:anywhere] ${titleClassName}`} style={{ fontSize: size }}>{title}</Tag>
      {text ? (
        <div className="flex flex-col gap-4 lg:gap-5 lg:items-end lg:self-stretch lg:justify-between">
          {intro && <p className={`trim-cap text-[13px] lg:text-[16px] leading-relaxed max-w-[56ch] lg:text-right ${dark ? "text-white/75" : "text-black/70"}`}>{intro}</p>}
          {(note || action) && (
            <div className="flex flex-col gap-4 lg:gap-5 items-end">
              {note && <p className={`trim-cap self-stretch text-[12px] font-bold lg:text-right ${dark ? "text-white/50" : "text-black/50"}`}>{note}</p>}
              {action}
            </div>
          )}
        </div>
      ) : action ? (
        <div className="justify-self-end">{action}</div>
      ) : null}
    </div>
  );
}

// ── Point grid ───────────────────────────────────────────
// Short points under a rule (only the first rule orange). Each point spans two rows of a subgrid, so the
// texts start on one line even when a heading wraps, and every row of points lines up on the same columns.
export function PointGrid({ items, dark, cols }: { items: { h: string; p: string }[]; dark: boolean; cols?: string }) {
  const c = cols ?? (items.length % 5 === 0 ? "lg:grid-cols-5" : items.length % 4 === 0 ? "lg:grid-cols-4" : items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2");
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${c} gap-x-8 lg:gap-x-10 gap-y-6 lg:gap-y-9`}>
      {items.map((n, i) => (
        <div key={n.h} className="relative row-span-2 grid grid-rows-subgrid gap-y-1.5 lg:gap-y-2 pt-3 lg:pt-5">
          <div className={`absolute top-0 left-0 right-0 h-[2px] ${i === 0 ? "bg-brand" : dark ? "bg-white/25" : "bg-black/20"}`} />
          <h3 className="text-[15px] lg:text-[18px] font-bold leading-tight">{n.h}</h3>
          <p className={`text-[12px] lg:text-[14px] leading-relaxed ${dark ? "text-white/65" : "text-black/65"}`}>{withPartnerLink(n.p)}</p>
        </div>
      ))}
    </div>
  );
}

// Card label: stands read as "Stand" rather than the internal "Booth"
export const tagLabel = (tag?: string) => (tag === "Booth" ? "Stand" : tag);

// ── Questions and answers ────────────────────────────────
// Opens with a smooth height and fade instead of jumping; answers stay in the page HTML for search engines.
export function Accordion({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const line = dark ? "border-white/30" : "border-black";
  return (
    <div className={`border-b-2 ${line}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        const id = `qa-${i}-${f.q.length}`;
        return (
          <div key={f.q} className={`border-t-2 ${line}`}>
            <h3 className="m-0">
              <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={id}
                className="w-full flex items-start justify-between gap-4 py-3 lg:py-4 text-left text-[14px] lg:text-[17px] font-bold leading-snug hover:text-[color:var(--signal)] transition-colors">
                {f.q}
                <span aria-hidden="true" className="relative shrink-0 w-4 h-4 mt-1">
                  <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-[color:var(--signal)]" />
                  <span className="absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-[color:var(--signal)] transition-transform duration-300 ease-out motion-reduce:transition-none"
                    style={{ transform: `translateX(-50%) scaleY(${isOpen ? 0 : 1})` }} />
                </span>
              </button>
            </h3>
            <div id={id} role="region" className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
              <div className="overflow-hidden">
                <p className={`pb-4 lg:pb-5 pr-8 text-[13px] lg:text-[15px] leading-relaxed max-w-[68ch] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${dark ? "text-white/70" : "text-black/70"}`}
                  style={{ opacity: isOpen ? 1 : 0, transform: isOpen ? "none" : "translateY(-6px)" }}>{withPartnerLink(f.a)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── WeChat QR pop-up ─────────────────────────────────────
function WeChatModal({ m, onClose }: { m: ContentType["footer"]["messengers"]; onClose: () => void }) {
  const dialog = useDialogFocus();
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [onClose]);
  return (
    <div ref={dialog} className="reel-in fixed inset-0 z-[300] bg-black/80 flex items-center justify-center p-6" onClick={onClose}
      role="dialog" aria-modal="true" aria-labelledby="wechat-title">
      <div className="relative bg-white text-black w-full max-w-[360px] p-7 sm:p-8 text-center" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-black text-white hover:bg-[color:var(--signal)] transition-colors" aria-label="Close">
          <X size={18} />
        </button>
        <h2 id="wechat-title" className="display" style={{ fontSize: "1.5rem" }}>WeChat</h2>
        <p className="mt-2 text-[13px] text-black/65">Scan the code in WeChat to add us.</p>
        <img src={m.wechat.qr} alt="Stagency China WeChat QR code" width={600} height={600} className="mt-5 mx-auto w-full max-w-[260px] h-auto" />
        {/* phones only: open the add-contact screen straight in the WeChat app */}
        <div className="sm:hidden mt-6">
          <a href={m.wechat.link} target="_blank" rel="noopener noreferrer" className="btn btn-brand cut-sm !text-[12px]">Open in WeChat</a>
        </div>
      </div>
    </div>
  );
}

// A text link or button that opens the WeChat QR pop-up
export function WeChatLink({ m, className, children, ariaLabel, title }: {
  m: ContentType["footer"]["messengers"]; className?: string; children: ReactNode; ariaLabel?: string; title?: string;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <button type="button" data-contact="wechat" onClick={() => setOpen(true)} className={className} aria-haspopup="dialog" aria-label={ariaLabel} title={title}>{children}</button>
      {open && createPortal(<WeChatModal m={m} onClose={close} />, document.body)}
    </>
  );
}

// ── Social and messenger buttons (footer) ────────────────
export function SocialButtons({ socials, m }: {
  socials: ContentType["footer"]["socials"]["links"]; m: ContentType["footer"]["messengers"];
}) {
  // App icons spread across the logo's width (first icon under its left edge, last under its right);
  // the padding/negative margin gives each a 40 px tap area without moving it
  const icon = "flex items-center justify-center p-2 -m-2 text-inherit hover:text-[color:var(--signal)] transition-colors";
  const Glyph = ({ name }: { name: string }) => (
    <svg viewBox="0 0 24 24" className="w-6 h-6 lg:w-[26px] lg:h-[26px]" fill="currentColor" aria-hidden="true"><path d={BRAND_ICONS[name]} /></svg>
  );
  const links = [...socials, { name: "WhatsApp", url: m.whatsapp }, { name: "Telegram", url: m.telegram }];
  return (
    <ul className="w-[260px] lg:w-[300px] flex items-center justify-between">
      {links.map((l) => (
        <li key={l.name}>
          <a href={l.url} target="_blank" rel="noopener noreferrer" aria-label={`Stagency China on ${l.name}`} title={l.name} className={icon}><Glyph name={l.name} /></a>
        </li>
      ))}
      <li><WeChatLink m={m} className={icon} ariaLabel="Stagency China on WeChat" title="WeChat"><Glyph name="WeChat" /></WeChatLink></li>
    </ul>
  );
}

// ── Responsive photo ─────────────────────────────────────
// Every JPG in /assets has WebP copies at 800 and 1600 px (made by scripts/make-webp.py);
// browsers pick the smallest that fits, and the JPG stays as the fallback.
// Where the subject of a photo sits, so wide and narrow crops keep the best part in view
const FOCUS: Record<string, string> = {
  "/assets/projects/gala-400-shanghai-3.jpg": "50% 40%",
  "/assets/projects/great-wall-gala-beijing-1.jpg": "50% 60%",
  "/assets/projects/gala-40-hongkong-2.jpg": "50% 42%",
  "/assets/content/great-wall-gala-setup-aerial.jpg": "50% 50%",
  "/assets/venues/shanghai-yan-garden.jpg": "50% 75%",
  "/assets/venues/shanghai-amanyangyun.jpg": "50% 55%",
};

export function Picture({ src, alt, sizes = "100vw", className, loading = "lazy", draggable, style }: {
  src: string; alt: string; sizes?: string; className?: string; loading?: "lazy" | "eager"; draggable?: boolean; style?: CSSProperties;
}) {
  const responsive = /^\/assets\/.+\.jpe?g$/i.test(src);
  const base = src.replace(/\.jpe?g$/i, "");
  const dim = IMAGE_SIZES[src];
  return (
    <picture className="contents">
      {responsive && <source type="image/webp" srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`} sizes={sizes} />}
      <img src={src} alt={alt} loading={loading} decoding="async" draggable={draggable} className={className} style={FOCUS[src] ? { objectPosition: FOCUS[src], ...style } : style}
        width={dim?.[0]} height={dim?.[1]} />
    </picture>
  );
}

// ── Case card ────────────────────────────────────────────
export function CaseCard({ title, sub, tag, src, video, href, onClick, large = false }: {
  title: string; sub: string; tag: string; src: string; video?: string | null; href: string; onClick?: (e: React.MouseEvent) => void; large?: boolean;
}) {
  const vid = useRef<HTMLVideoElement>(null);
  // decided after load, so the prerendered page and the live page start out identical
  const [canHover, setCanHover] = useState(false);
  useEffect(() => {
    setCanHover(!!window.matchMedia?.("(hover: hover)").matches && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const start = () => { if (canHover && vid.current) { vid.current.currentTime = 0; vid.current.play().catch(() => {}); } };
  const stop = () => { vid.current?.pause(); };
  return (
    <a href={href} onClick={onClick} onMouseEnter={video ? start : undefined} onMouseLeave={video ? stop : undefined}
      className={`group relative block w-full h-full overflow-hidden bg-zinc-800 text-left cut-md ${large ? "min-h-[360px]" : "min-h-[260px]"} lg:min-h-0`}
      aria-label={`${title}, ${sub}. Open gallery`}>
      <Picture src={src} alt={`${title}, ${sub}`} sizes={large ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
      {video && canHover && (
        <video ref={vid} src={video} muted loop playsInline preload="none" aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.1) 55%, rgba(0,0,0,0) 100%)" }} />
      <span className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white text-black text-[11px] sm:text-[12px] font-bold px-2 sm:px-2.5 py-0.5 sm:py-1">{tagLabel(tag)}</span>
      {video && (
        <span className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1.5 bg-black/55 text-white text-[11px] sm:text-[12px] font-bold px-2 sm:px-2.5 py-0.5 sm:py-1">
          <Play size={11} fill="currentColor" /> Video
        </span>
      )}
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-7 pb-4 sm:pb-8 lg:pb-9 pl-6 sm:pl-7 lg:pl-8">
        <h3 className="text-white font-bold leading-[1.02]"
          style={{ fontSize: large ? "clamp(1.45rem,2.3vw,2.2rem)" : "1.15rem", letterSpacing: "-0.008em" }}>
          {title}
        </h3>
        <p className="text-white/70 text-[12px] mt-2">{sub}</p>
      </div>
      <span className="absolute bottom-0 left-[76px] right-0 h-[4px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
    </a>
  );
}

// ── Gallery lightbox ─────────────────────────────────────
export function ImageGallery({ images, video, poster, title, subtitle, tag, story, onClose, asPage = false, startIndex = 0 }: {
  asPage?: boolean; startIndex?: number; images: string[]; video?: string | null; poster?: string; title: string; subtitle?: string; tag?: string; story?: CaseItem["story"]; onClose: () => void;
}) {
  // on a case address the case name is the page's main heading
  const TitleTag = asPage ? "h1" : "h3";
  const [idx, setIdx] = useState(startIndex);
  const swipe = useRef(0);
  // The project reel (if any) is the first slide, followed by the photos
  const media: { kind: "video" | "photo"; src: string }[] = [
    ...(video ? [{ kind: "video" as const, src: video }] : []),
    ...images.map((src) => ({ kind: "photo" as const, src })),
  ];
  const total = media.length;
  const cur = media[idx];

  const dialog = useDialogFocus();
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.target instanceof HTMLVideoElement) return;
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [total, onClose]);

  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  // Full-screen viewer: the whole photo or video at the largest size the screen allows, never cropped
  return (
    <div ref={dialog} className="reel-in fixed inset-0 z-[300] flex flex-col" style={{ backgroundColor: "#000" }} onClick={onClose}
      role="dialog" aria-modal="true" aria-label={title}>
      <div className="flex items-center justify-between gap-6 px-4 lg:px-8 pt-3 lg:pt-5 pb-3 text-white shrink-0">
        <div className="min-w-0">
          <TitleTag className="font-bold leading-tight m-0 truncate" style={{ fontSize: "clamp(1rem,1.6vw,1.35rem)", letterSpacing: "-0.008em" }}>{title}</TitleTag>
          {subtitle && <p className="text-white/55 text-[12px] lg:text-[13px] mt-1 truncate">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-4 lg:gap-5 shrink-0">
          {total > 1 && <span className="text-sm font-bold tabular-nums text-white/70">{idx + 1} / {total}</span>}
          <button onClick={onClose} className="w-11 h-11 flex items-center justify-center bg-white text-black hover:bg-[color:var(--signal)] transition-colors" aria-label="Close">
            <X size={20} />
          </button>
        </div>
      </div>
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 lg:px-20"
        onTouchStart={(e) => { swipe.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - swipe.current;
          if (total > 1 && Math.abs(dx) > 45) (dx < 0 ? next : prev)();
        }}>
        {cur.kind === "video"
          ? <video key={cur.src} src={cur.src} poster={poster} controls autoPlay playsInline onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-full w-auto h-auto bg-black" />
          : <span className="contents" onClick={(e) => e.stopPropagation()}>
              <Picture key={cur.src} src={cur.src} loading="eager" sizes="100vw" alt={`${title}, photo ${idx + (video ? 0 : 1)} of ${images.length}`}
                className="max-w-full max-h-full w-auto h-auto object-contain select-none" />
            </span>}
        {total > 1 && (
          <>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous"
              className="absolute left-0 lg:left-4 top-1/2 -translate-y-1/2 w-11 h-16 lg:w-12 flex items-center justify-center bg-black/60 lg:bg-white/10 hover:bg-white hover:text-black text-white transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next"
              className="absolute right-0 lg:right-4 top-1/2 -translate-y-1/2 w-11 h-16 lg:w-12 flex items-center justify-center bg-black/60 lg:bg-white/10 hover:bg-white hover:text-black text-white transition-colors">
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>
      {total > 1 ? (
        <div className="flex justify-center flex-wrap gap-2 px-4 py-4 lg:py-5 shrink-0" onClick={(e) => e.stopPropagation()}>
          {media.map((m, i) => (
            <button key={m.src} onClick={() => setIdx(i)} aria-label={m.kind === "video" ? "Video" : `Photo ${i + (video ? 0 : 1)}`}
              aria-current={i === idx ? "true" : undefined} className="h-7 border-y-[12px] border-transparent transition-all duration-200"
              style={{ width: i === idx ? "40px" : "16px", background: i === idx ? "var(--brand-gradient)" : "rgba(255,255,255,0.3)", backgroundClip: "padding-box" }} />
          ))}
        </div>
      ) : <div className="h-4 lg:h-5 shrink-0" />}
      {story && <div className="px-4 lg:px-8 pb-6" onClick={(e) => e.stopPropagation()}><CaseStory story={story} /></div>}
    </div>
  );
}

function CaseStory({ story }: { story: NonNullable<CaseItem["story"]> }) {
  const parts = [["The brief", story.brief], ["Our idea", story.idea], ["The result", story.result]] as const;
  return (
    <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 mt-8 pt-6 border-t border-white/20 text-white">
      {parts.map(([label, text]) => (
        <div key={label}>
          <h4 className="text-[12px] font-bold mb-2" style={{ color: "var(--signal)" }}>{label}</h4>
          <p className="text-[13px] leading-relaxed text-white/80">{text}</p>
        </div>
      ))}
      {story.guests && <p className="sm:col-span-3 text-[13px] font-bold">{story.guests} guests</p>}
    </div>
  );
}

// ── Ending section: CTA, big email button, photo ─────────
// The landing pages in other languages pass their own texts (text, form, lang, hints) and a messenger row (extra)
export function EndingSection({ c, dark = false, text, form, lang, hints, extra }: {
  c: ContentType; dark?: boolean;
  text?: { headline: string; sub: string; briefCtaLabel: string; briefCta: string; orEmail: string; photoAlt: string };
  form?: FormText; lang?: string; hints?: FormHints; extra?: ReactNode;
}) {
  const e = { ...c.ending, ...text };
  // the headline always fits on two lines: sized from the column width and its longest line
  const longest = Math.max(...e.headline.split("\n").map((l) => l.length));
  const perChar = /[\u0400-\u04FF]/.test(e.headline) ? 0.86 : 0.74; // Cyrillic capitals run wider
  const fontSize = `min(4.2rem, ${Math.min(12, 97 / (longest * perChar)).toFixed(2)}cqw)`;
  // letters differ in width, so after layout shrink the headline if its longest line still overflows
  const head = useRef<HTMLHeadingElement>(null);
  useIsoLayoutEffect(() => {
    const h = head.current;
    if (!h) return;
    const fit = () => {
      h.style.fontSize = fontSize;
      if (h.scrollWidth > h.clientWidth + 1) h.style.fontSize = `${(parseFloat(getComputedStyle(h).fontSize) * h.clientWidth / h.scrollWidth) * 0.99}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(h.parentElement!);
    return () => ro.disconnect();
  }, [fontSize]);
  const [briefOpen, setBriefOpen] = useState(false);
  useEffect(() => {
    const open = () => setBriefOpen(true);
    window.addEventListener("stagency:brief", open);
    return () => window.removeEventListener("stagency:brief", open);
  }, []);
  const closeBrief = useCallback(() => setBriefOpen(false), []);
  return (
    <section id="contact" data-bg={dark ? "dark" : "light"} className={`slide slide-anim px-6 lg:px-20 ${dark ? "bg-black" : "bg-white"}`} aria-labelledby="contact-heading">
      <div className="max-w-[1360px] mx-auto bg-brand cut-lg grid lg:grid-cols-[1fr_1fr] overflow-hidden">
        <div className={`text-black px-6 sm:px-10 lg:px-14 pt-6 lg:pt-14 pb-12 ${extra ? "lg:pb-14" : "lg:pb-24"} flex flex-col`} style={{ containerType: "inline-size" }}>
          {/* always two lines: sized from the column width (widest line ≈ 8.1 × the font size) */}
          <h2 ref={head} id="contact-heading" className="display" style={{ whiteSpace: "pre", fontSize }}>
            {e.headline}
          </h2>
          <p className="mt-4 lg:mt-6 text-[13px] lg:text-[17px] leading-snug max-w-[34ch] font-medium">{e.sub}</p>
          <button type="button" onClick={() => { trackBrief("proposal_click"); setBriefOpen(true); }}
            className="group mt-5 lg:mt-10 self-start max-w-full inline-flex flex-col items-start gap-1 bg-black text-white pl-9 pr-10 py-5 lg:pl-11 lg:pr-14 lg:py-6 cut-sm text-left transition-transform duration-150 active:scale-[0.98] hover:bg-[#1a1a1a]">
            <span className="text-[12px] font-bold" style={{ color: "var(--signal)" }}>{e.briefCtaLabel}</span>
            <span className="font-bold leading-tight" style={{ fontSize: "clamp(1rem, 1.4vw, 1.5rem)" }}>{e.briefCta}</span>
          </button>
          <p className="mt-4 text-[12px] lg:text-[14px] font-medium">
            {e.orEmail}{" "}
            <a href={e.mailto} className="font-bold underline underline-offset-4 inline-block whitespace-nowrap" style={{fontSize:"min(1em, 4.15cqi)"}}>
              {e.cta}
            </a>
          </p>
          {extra}
        </div>
        {/* phones: the full venue photo sits on top, uncropped by the corner cut */}
        <div className="relative order-first lg:order-none aspect-[3/2] lg:aspect-auto lg:min-h-0">
          <Picture src={e.photo} alt={e.photoAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>
      {briefOpen && createPortal(<BriefForm c={c} onClose={closeBrief} form={form} lang={lang} hints={hints} />, document.body)}
    </section>
  );
}
