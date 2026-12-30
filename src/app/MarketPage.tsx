// Russian and Italian landing pages (/ru, /it): the whole offer on one page, in the visitor's language.
// Same building blocks and rules as the English site: one section per screen, black and white alternating,
// titles left with descriptions right, orange buttons on the right.
import type { ReactNode } from "react";
import { Play } from "lucide-react";
import type { ContentType } from "./content";
import { IMGS, VIDEOS } from "./images";
import { Accordion, CaseCard, FitText, Picture, Placeholder, TitleRow, VideoBg, PointGrid, withPartnerLink } from "./ui";
import { LocalEnding } from "./LocalPage";
import { casePath } from "./routes";
import { localPath, pageByKey, type Market } from "./seo/markets";

const H2 = "clamp(1.7rem, 3.2vw, 3rem)";
const BTN = "btn btn-brand cut-sm shrink-0 !py-3 !text-[12px] lg:!text-[13px]";

// short: on low screens a top-anchored section starts closer to the menu, so a long question list still fits
function Slide({ dark, id, label, top = false, short = false, children }: { dark: boolean; id: string; label: string; top?: boolean; short?: boolean; children: ReactNode }) {
  return (
    <section id={id} data-bg={dark ? "dark" : "light"} aria-label={label}
      className={`slide slide-anim px-6 lg:px-20 ${top ? "slide-top" : ""} ${short ? "[@media(max-height:760px)]:!pt-[calc(var(--nav-h)+2.5rem)]" : ""} ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
      <div className="max-w-[1360px] mx-auto">{children}</div>
    </section>
  );
}


// Photo card with a title and one line under it (services, cities, guides); links to the page in this language
function PhotoCards({ items, dark, h, go, linkClick }: {
  items: { h: string; p: string; image: string; alt: string; href?: string }[]; dark: boolean; h: string;
  go: (p: string) => void; linkClick: (fn: () => void) => (e: React.MouseEvent) => void;
}) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-5 lg:gap-y-7">
      {items.map((it) => {
        const body = (
          <>
            <div className={`relative overflow-hidden cut-md bg-zinc-800 ${h}`}>
              <Picture src={it.image} alt={it.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
            </div>
            <h3 className="mt-3 text-[15px] lg:text-[18px] font-bold leading-tight group-hover:text-[color:var(--signal)] transition-colors">{it.h}</h3>
            <p className={`mt-1 text-[12px] lg:text-[14px] leading-relaxed ${dark ? "text-white/65" : "text-black/65"}`}>{it.p}</p>
          </>
        );
        return (
          <li key={it.h}>
            {it.href ? <a href={it.href} onClick={linkClick(() => go(it.href!))} className="group block">{body}</a> : body}
          </li>
        );
      })}
    </ul>
  );
}

export function MarketPage({ c, m, onPromo, linkClick, go, openCases }: {
  c: ContentType; m: Market; onPromo: () => void;
  linkClick: (fn: () => void) => (e: React.MouseEvent) => void;
  go: (path: string) => void; openCases: () => void;
}) {
  const href = (key: string) => { const p = pageByKey(m, key); return p ? localPath(m, p) : undefined; };
  const guides = m.pages.filter((p) => p.kind === "guide" && p.key !== "page:about");
  const toContact = linkClick(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }));
  const brief = <a href="#contact" onClick={toContact} className={BTN}>{m.nav.cta}</a>;
  return (
    <main id="main-content" lang={m.htmlLang}>
      {/* Hero: same as the English home page — logo lockup and slogan over the video, heading and promo on the bottom line */}
      <section data-bg="hero" className="relative h-[100svh] min-h-[560px] bg-black overflow-hidden flex items-center justify-center text-center" style={{ scrollSnapAlign: "start" }}>
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{ filter: "saturate(1.35) contrast(1.06) brightness(1.08)" }}>
            <VideoBg src={VIDEOS.home.src} mobileSrc={VIDEOS.home.mobileSrc} poster={VIDEOS.home.poster} />
          </div>
          <div className="absolute inset-x-0 top-0 h-32" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0))" }} />
          <div className="absolute inset-x-0 bottom-0 h-28" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0))" }} />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center px-5 pt-[72px] lg:pt-[84px] pb-[150px] lg:pb-[110px] h-full">
          <div style={{ width: "min(500px, 78vw)", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.4)) drop-shadow(0 2px 8px rgba(0,0,0,0.22))" }}>
            <div className="hero-logo m-0">
              <img src="/assets/stagency-logo-hero.webp" alt="Stagency China by New Imagination DMC Group China" width={1000} height={512} className="block w-full h-auto" />
            </div>
            <FitText text={c.hero.slogan} className="hero-in d-3 display text-white mt-9 lg:mt-12 text-center" />
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 z-10 px-6 lg:px-20 hero-in d-5">
          <div className="max-w-[1360px] mx-auto border-t border-white/25 py-5 lg:py-6 flex flex-col items-center sm:flex-row sm:justify-between gap-4 sm:gap-8 text-center sm:text-left">
            <div className="min-w-0">
              <h1 className="text-white text-[12px] sm:text-[13px] lg:text-[14px] font-bold leading-snug text-balance m-0">{m.hero.h1}</h1>
              <p className="mt-1 text-white/70 text-[11px] sm:text-[12px] lg:text-[13px] leading-snug text-balance m-0">{m.hero.sub}</p>
            </div>
            <div className="empty:hidden shrink-0">
              <Placeholder ready={c.hero.reel.ready} label="showreel" compact>
                <button onClick={onPromo} className="btn bg-white text-black hover:bg-[color:var(--signal)] hover:text-white gap-2 !px-4 !py-2.5 !text-[11px] lg:!text-[12px]">
                  <Play size={11} fill="currentColor" aria-hidden="true" />
                  {m.hero.promo}
                </button>
              </Placeholder>
            </div>
          </div>
        </div>
      </section>

      {/* About: photo left, four reasons right */}
      <Slide dark={false} id="about" label={m.about.title}>
        <TitleRow title={m.about.title} size={H2} intro={withPartnerLink(m.about.intro)} dark={false} />
        <div className="mt-6 lg:mt-10 grid lg:grid-cols-2 gap-x-20 gap-y-6 items-start">
          <div>
          <div className="relative overflow-hidden cut-lg bg-zinc-800 h-[clamp(140px,calc(100svh-620px),340px)]">
            <Picture src={c.whoWeAre.image} alt={m.about.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 w-full h-full object-cover object-[center_85%]" />
          </div>
          {href("page:about") && <a href={href("page:about")} onClick={linkClick(() => go(href("page:about")!))} className={`${BTN} mt-5 inline-flex`}>{m.lang === "ru" ? "Подробнее о компании" : "Chi siamo"}</a>}
          </div>
          <PointGrid items={m.about.points} dark={false} cols="lg:grid-cols-2" />
        </div>
      </Slide>

      <Slide dark id="services" label={m.services.title}>
        <TitleRow title={m.services.title} size={H2} intro={m.services.intro} dark action={brief} />
        <div className="mt-6 lg:mt-10">
          <PhotoCards items={m.services.items.map((it) => ({ ...it, href: href(it.key) }))} dark go={go} linkClick={linkClick} h="h-[clamp(90px,calc((100svh-560px)/2),210px)]" />
        </div>
      </Slide>

      <Slide dark={false} id="cases" label={m.cases.title}>
        <TitleRow title={m.cases.title} size={H2} intro={m.cases.intro} dark={false}
          action={<a href="/portfolio" onClick={linkClick(openCases)} className={BTN}>{m.cases.all}</a>} />
        <div className="mt-6 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[clamp(130px,calc((100svh-400px)/2),300px)] gap-3 lg:gap-5">
          {m.cases.items.map((it) => {
            const to = href(`case:${it.id}`) ?? casePath(it.id);
            return (
              <CaseCard key={it.id} title={it.title} sub={it.sub} tag={it.stand ? m.cases.standTag : m.cases.tag}
                src={IMGS.getProject(it.id)?.preview || ""} video={IMGS.getProject(it.id)?.video}
                href={to} onClick={linkClick(() => go(to))} />
            );
          })}
        </div>
      </Slide>

      <Slide dark id="cities" label={m.cities.title}>
        <TitleRow title={m.cities.title} size={H2} intro={m.cities.intro} dark />
        <div className="mt-6 lg:mt-10">
          <PhotoCards items={m.cities.items.map((it) => ({ ...it, href: href(it.key) }))} dark go={go} linkClick={linkClick} h="h-[clamp(120px,calc(100svh-520px),340px)]" />
        </div>
      </Slide>

      <Slide dark={false} id="process" label={m.process.title}>
        <TitleRow title={m.process.title} size={H2} dark={false} />
        <ol className="mt-6 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-[1340px]:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-5">
          {m.process.steps.map((s, i) => (
            <li key={s.h} className="relative pt-3 lg:pt-5">
              <div className={`absolute top-0 left-0 right-0 h-[2px] ${i === 0 ? "bg-brand" : "bg-black/20"}`} />
              <p className="text-[12px] font-bold" style={{ color: "var(--signal)" }}>{m.process.step} {i + 1}</p>
              <h3 className="mt-1 text-[15px] lg:text-[18px] font-bold leading-tight">{s.h}</h3>
              <p className="mt-1.5 lg:mt-2 text-[12px] lg:text-[14px] leading-relaxed text-black/65">{s.p}</p>
            </li>
          ))}
        </ol>
      </Slide>

      <Slide dark id="clients" label={m.clients.title}>
        <TitleRow title={m.clients.title} size={H2} intro={m.clients.intro} dark />
        {/* who we work with (first row) and how (second row): one grid, same columns, same type */}
        <div className="mt-6 lg:mt-10"><PointGrid items={[...m.clients.groups, ...m.clients.points]} dark cols="lg:grid-cols-4" /></div>
      </Slide>

      {/* Numbers and questions; starts high so an opening answer grows downwards */}
      <Slide dark={false} id="faq" label={m.faqTitle} top short>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-10 gap-y-5">
          {m.stats.map((s, i) => (
            <li key={s.label} className={`border-t-2 pt-2 lg:pt-5 ${i === 0 ? "border-[color:var(--signal)]" : "border-black/20"}`}>
              <p className="display [@media(max-height:760px)]:!text-[2.2rem]" style={{ fontSize: "clamp(1.8rem, 3.6vw, 3.4rem)" }}>{s.value}</p>
              <p className="mt-1 text-[12px] lg:text-[14px] font-bold text-black/55">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 lg:mt-14 [@media(max-height:760px)]:lg:mt-7 grid lg:grid-cols-4 gap-x-10 gap-y-5">
          <h2 className="display trim-cap lg:col-span-2" style={{ fontSize: H2 }}>{m.faqTitle}</h2>
          <div className="lg:col-span-2"><Accordion items={m.faq} /></div>
        </div>
      </Slide>

      {/* Guides in this language */}
      {guides.length > 0 && (
        <Slide dark id="guides" label={m.ui.guidesTitle}>
          <TitleRow title={m.ui.guidesTitle} size={H2} intro={m.ui.guidesIntro} dark />
          {/* a compact two-column list, so every guide fits on one screen */}
          <ul className={`mt-6 lg:mt-10 grid grid-cols-1 ${guides.length > 15 ? "sm:grid-cols-2 lg:grid-cols-4" : guides.length > 8 ? "sm:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-2"} gap-x-10`}>
            {guides.map((g) => (
              <li key={g.slug} className="border-t-2 border-white/30">
                <a href={localPath(m, g)} onClick={linkClick(() => go(localPath(m, g)))} className={`group flex items-start justify-between gap-6 py-3 ${guides.length > 15 ? "lg:py-2" : "lg:py-4"}`}>
                  <span className="min-w-0">
                    <span className="block text-[14px] lg:text-[17px] font-bold leading-tight group-hover:text-[color:var(--signal)] transition-colors">{g.nav}</span>
                    {guides.length <= 8 && <span className="mt-1 block text-[12px] lg:text-[13px] leading-relaxed text-white/60 line-clamp-1">{g.metaDescription}</span>}
                  </span>
                  <span aria-hidden="true" className="shrink-0 mt-0.5 text-[16px] lg:text-[18px] transition-transform group-hover:translate-x-1">→</span>
                </a>
              </li>
            ))}
          </ul>
        </Slide>
      )}

      <LocalEnding c={c} m={m} dark={guides.length === 0} />
    </main>
  );
}
