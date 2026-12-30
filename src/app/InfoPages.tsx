// Search-focused pages: services hub and service pages, city pages, event support, guides and thank-you.
// Same rules as the rest of the site: black and white sections in turn, one section per screen,
// big capital titles on the left, descriptions aligned right, orange buttons on the right,
// photos with the logo's angled cut.
import type { ReactNode } from "react";
import type { ContentType } from "./content";
import { IMGS } from "./images";
import { Accordion, CaseCard, EndingSection, Picture, PointGrid, TitleRow } from "./ui";
import { trackBrief } from "./analytics";
import { casePath, servicePath, cityPath, guidePath, SUPPORT_PATH, VENUES_PATH, venuePath, venueTitle, crumbsFor, type Route } from "./routes";
import { SERVICES, SERVICES_HUB, PROCESS, serviceById } from "./seo/services";
import { CITIES, cityById } from "./seo/cities";
import { regionalById, regionalLinks, singapore } from "./seo/regional";
import { SUPPORT } from "./seo/support";
import { GUIDES, GUIDES_HUB, guideById } from "./seo/guides";
import { VENUE_CITIES, VENUES_HUB, venueCityById, venuesForCityPage } from "./seo/venues";
import type { Faq, TextBlock, Venue } from "./seo/types";

type Click = (fn: () => void) => (e: React.MouseEvent) => void;
export type NavProps = { c: ContentType; go: (path: string) => void; linkClick: Click; toContact: () => void };

const BTN = "btn btn-brand cut-sm shrink-0 !py-3 !text-[12px] lg:!text-[13px]";
const H2_SIZE = "clamp(1.7rem, 3.2vw, 3rem)";

// ── Building blocks ──────────────────────────────────────
export function Breadcrumbs({ route, go, linkClick, dark = true }: { route: Route; go: NavProps["go"]; linkClick: Click; dark?: boolean }) {
  const items = [{ name: "Home", path: "/" }, ...crumbsFor(route)];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 lg:mb-6">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] lg:text-[13px] font-bold ${dark ? "text-white/55" : "text-black/55"}`}>
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1
              ? <a href={it.path} onClick={linkClick(() => go(it.path))} className={`hover:text-[color:var(--signal)] transition-colors ${dark ? "text-white/75" : "text-black/75"}`}>{it.name}</a>
              : <span aria-current="page" className="line-clamp-1">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// top: content starts high instead of centred, so opening an answer only grows downwards
function Slide({ dark, label, id, children, top = false }: { dark: boolean; label: string; id?: string; children: ReactNode; top?: boolean }) {
  return (
    <section id={id} data-bg={dark ? "dark" : "light"} aria-label={label}
      className={`slide slide-anim px-6 lg:px-20 ${top ? "slide-top" : ""} ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
      <div className="max-w-[1360px] mx-auto">{children}</div>
    </section>
  );
}

// Section title on the left; optional description aligned right and a button on the right
function HeadRow({ title, intro, action, dark }: { title: string; intro?: string; action?: ReactNode; dark: boolean }) {
  return <TitleRow title={title} size={H2_SIZE} intro={intro} action={action} dark={dark} />;
}

function PageHero({ route, nav, h1, intro, image, imageAlt, cta = true, ctaLabel, extra }: {
  route: Route; nav: NavProps; h1: string; intro: string; image?: string; imageAlt?: string; cta?: boolean; ctaLabel?: string; extra?: ReactNode;
}) {
  // long titles get a smaller size so the header still fits one screen
  const size = h1.length > 40 ? "clamp(1.6rem, 3.1vw, 2.9rem)" : "clamp(1.9rem, 4vw, 3.8rem)";
  return (
    <section data-bg="dark" className="slide slide-anim bg-black text-white px-6 lg:px-20">
      <div className="max-w-[1360px] mx-auto">
        <Breadcrumbs route={route} go={nav.go} linkClick={nav.linkClick} />
        <TitleRow as="h1" title={h1} size={size} intro={intro} note={extra} dark
          action={cta ? <a href="#contact" onClick={nav.linkClick(() => {
            trackBrief(ctaLabel === "Request a venue shortlist" ? "venue_shortlist_click" : "proposal_click");
            window.dispatchEvent(new Event("stagency:brief"));
          })} className={BTN}>{ctaLabel ?? "Request an Event Proposal"}</a> : undefined} />
        {image && (
          <div className="relative mt-6 lg:mt-10 cut-lg overflow-hidden bg-zinc-900 h-[clamp(160px,calc(100svh-540px),560px)] lg:h-[clamp(150px,calc(100svh-520px),560px)]">
            <Picture src={image} alt={imageAlt ?? ""} loading="eager" sizes="(min-width: 1440px) 1360px, 100vw" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

// Text blocks side by side, so a section fits one screen on desktop
function BlockColumns({ blocks, dark, cols }: { blocks: TextBlock[]; dark: boolean; cols?: number }) {
  const n = cols ?? Math.min(blocks.length, 4);
  const grid = n >= 4 ? "lg:grid-cols-2 xl:grid-cols-4" : n === 3 ? "lg:grid-cols-3" : n === 2 ? "lg:grid-cols-2" : "";
  const muted = dark ? "text-white/70" : "text-black/70";
  return (
    <div className={`grid grid-cols-1 ${grid} gap-x-10 gap-y-6`}>
      {blocks.map((b, i) => (
        <div key={b.h} className="relative pt-3 lg:pt-5">
          <div className={`absolute top-0 left-0 right-0 h-[2px] ${i === 0 ? "bg-brand" : dark ? "bg-white/25" : "bg-black/20"}`} />
          <h3 className="text-[15px] lg:text-[19px] font-bold leading-tight">{b.h}</h3>
          {b.p.filter(Boolean).map((t) => (
            <p key={t.slice(0, 32)} className={`mt-2 lg:mt-3 text-[13px] lg:text-[14px] xl:text-[15px] [@media(max-height:760px)]:!text-[13px] [@media(max-height:760px)]:!leading-snug leading-relaxed ${muted}`}>{t}</p>
          ))}
          {b.list && (
            <ul className="mt-3 space-y-1.5">
              {b.list.map((li) => (
                <li key={li} className={`relative pl-4 text-[13px] lg:text-[15px] leading-relaxed ${muted}`}>
                  <span className="absolute left-0 top-[0.6em] w-1.5 h-1.5 bg-brand" aria-hidden="true" />{li}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

// Short cards with a coloured top line, like the advantages under "Who we are"

// A list in columns with heavy rules, like the home services list
function RuledList({ items, dark }: { items: string[]; dark: boolean }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
      {items.map((it) => (
        <li key={it} className={`border-t-2 ${dark ? "border-white/40" : "border-black"} py-2.5 lg:py-3.5 text-[13px] lg:text-[16px] font-bold`}>{it}</li>
      ))}
    </ul>
  );
}

// Image plates with the title in the middle, as under "What we do"
type Tile = { href: string; title: string; image: string; alt: string };
function Tiles({ items, nav, cols = 3, stack = false }: { items: Tile[]; nav: NavProps; cols?: 3 | 4; stack?: boolean }) {
  const rows = Math.ceil(items.length / cols);
  const h = stack
    ? "h-[clamp(80px,calc((100svh-360px)/3),220px)] lg:h-[clamp(200px,calc(100svh-420px),460px)]"
    : rows > 1
    ? "h-[clamp(84px,calc((100svh-360px)/4),200px)] lg:h-[clamp(140px,calc((100svh-380px)/2),300px)]"
    : "h-[clamp(100px,calc((100svh-360px)/3),220px)] lg:h-[clamp(200px,calc(100svh-420px),460px)]";
  return (
    <ul className={`grid grid-cols-1 ${stack ? "" : "min-[360px]:grid-cols-2"} ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-3 lg:gap-5`}>
      {items.map((t) => (
        <li key={t.href}>
          <a href={t.href} onClick={nav.linkClick(() => nav.go(t.href))} className={`group block relative overflow-hidden bg-zinc-800 cut-md ${h}`}>
            <Picture src={t.image} alt={t.alt} sizes={stack ? "(min-width: 1024px) 33vw, 100vw" : cols === 4 ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1024px) 33vw, 50vw"}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
            <div className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/25" />
            <h3 className="display absolute inset-0 flex items-center justify-center text-center px-4 lg:px-6 text-white text-balance"
              style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.6rem)", textShadow: "0 1px 12px rgba(0,0,0,0.35)" }}>{t.title}</h3>
            <span className="absolute bottom-0 left-[60px] right-0 h-[4px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const serviceTiles = (exclude?: string): Tile[] => [
  ...SERVICES.filter((s) => s.id !== exclude).map((s) => ({ href: servicePath(s.id), title: s.name, image: s.image, alt: s.imageAlt })),
  { href: SUPPORT_PATH, title: "Event support for agencies", image: SUPPORT.image, alt: SUPPORT.imageAlt },
];

function LinkRow({ links, nav, dark }: { links: { label: string; path: string }[]; nav: NavProps; dark: boolean }) {
  return (
    <ul className="mt-5 lg:mt-8 flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.path}>
          <a href={l.path} onClick={nav.linkClick(() => nav.go(l.path))}
            className={`inline-block px-3 py-1.5 text-[12px] font-bold transition-colors ${dark ? "bg-white text-black" : "bg-black text-white"} hover:bg-[color:var(--signal)] hover:text-black`}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

function ProcessSection({ dark, title = "How we work" }: { dark: boolean; title?: string }) {
  return (
    <Slide dark={dark} label={title}>
      <HeadRow dark={dark} title={title} />
      <ol className="mt-6 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-5">
        {PROCESS.map((s, i) => (
          <li key={s.h} className="relative pt-3 lg:pt-5">
            <div className={`absolute top-0 left-0 right-0 h-[2px] ${i === 0 ? "bg-brand" : dark ? "bg-white/25" : "bg-black/20"}`} />
            <p className="text-[12px] font-bold" style={{ color: "var(--signal)" }}>Step {i + 1}</p>
            <h3 className="mt-1 text-[15px] lg:text-[18px] font-bold leading-tight">{s.h}</h3>
            <p className={`mt-1.5 lg:mt-2 text-[12px] lg:text-[14px] leading-relaxed ${dark ? "text-white/65" : "text-black/65"}`}>{s.p}</p>
          </li>
        ))}
      </ol>
    </Slide>
  );
}

function CasesSection({ ids, nav, dark, title = "Our cases", links }: { ids: string[]; nav: NavProps; dark: boolean; title?: string; links?: { label: string; path: string }[] }) {
  const items = ids.map((id) => nav.c.cases.items.find((x) => x.id === id)).filter(Boolean) as ContentType["cases"]["items"];
  const shown = items.slice(0, 3);
  return (
    <Slide dark={dark} label={title}>
      <HeadRow dark={dark} title={title}
        action={<a href="/portfolio" onClick={nav.linkClick(() => nav.go("/portfolio"))} className={BTN}>{nav.c.cases.cta}</a>} />
      <div className={`mt-5 lg:mt-10 grid grid-cols-1 ${shown.length > 1 ? "sm:grid-cols-3" : ""} gap-3 lg:gap-4`}>
        {shown.map((m) => (
          <div key={m.id} className={`[&>a]:min-h-0 h-[clamp(120px,calc((100svh-360px)/3),300px)] sm:h-[clamp(200px,calc(100svh-440px),420px)] ${shown.length === 1 ? "sm:max-w-[680px]" : ""}`}>
            <CaseCard {...m} src={IMGS.getProject(m.id)?.preview || ""} video={IMGS.getProject(m.id)?.video} href={casePath(m.id)} onClick={nav.linkClick(() => nav.go(casePath(m.id)))} />
          </div>
        ))}
      </div>
      {items.length > 3 && (
        <ul className="mt-4 lg:mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] lg:text-[14px] font-bold">
          {items.slice(3).map((m) => (
            <li key={m.id}><a href={casePath(m.id)} onClick={nav.linkClick(() => nav.go(casePath(m.id)))} className={`underline underline-offset-4 decoration-[color:var(--signal)] decoration-2 hover:text-[color:var(--signal)] ${dark ? "text-white/85" : "text-black/85"}`}>{m.title}</a></li>
          ))}
        </ul>
      )}
      {links && links.length > 0 && <LinkRow links={links} nav={nav} dark={dark} />}
    </Slide>
  );
}

function FaqSection({ faq, dark, title = "Questions" }: { faq: Faq[]; dark: boolean; title?: string }) {
  return (
    <Slide dark={dark} label={title} top>
      <div className="grid lg:grid-cols-2 gap-6 lg:gap-20">
        <h2 className="display trim-cap" style={{ fontSize: H2_SIZE }}>{title}</h2>
        <Accordion items={faq} dark={dark} />
      </div>
    </Slide>
  );
}

export function PlanningLinks({ nav }: { nav: NavProps }) {
  const dates = guideById("best-time-for-events-in-china")!;
  const brief = guideById("china-event-brief-checklist")!;
  const title = "Plan your event in China";
  return (
    <Slide id="planning-links" dark label={title}>
      <HeadRow dark title={title} action={<a className={BTN} href="/guides" onClick={nav.linkClick(() => nav.go("/guides"))}>All guides</a>} />
      <div className="mt-5 lg:mt-10">
        <Tiles nav={nav} stack items={[
          { title: "Find a venue", href: VENUES_PATH, image: VENUES_HUB.image, alt: VENUES_HUB.imageAlt },
          { title: "Choose a date", href: guidePath(dates.id), image: dates.image, alt: dates.imageAlt },
          { title: "Prepare your brief", href: guidePath(brief.id), image: brief.image, alt: brief.imageAlt },
        ]} />
      </div>
    </Slide>
  );
}

export function ServicesHubPage({ nav }: { nav: NavProps }) {
  const route: Route = { page: "services", caseId: null };
  const tiles = serviceTiles();
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} h1={SERVICES_HUB.h1} intro={SERVICES_HUB.intro} image={SERVICES_HUB.image} imageAlt={SERVICES_HUB.imageAlt} />
      <Slide dark={false} label="What we produce">
        <HeadRow dark={false} title="What we produce" intro="Every format, one production team. Choose a format to see what it involves, our cases and answers to common questions." />
        <div className="mt-5 lg:mt-10"><Tiles items={tiles} nav={nav} cols={4} /></div>
      </Slide>
      <Slide dark label={SERVICES_HUB.blocks[0].h}>
        <HeadRow dark title={SERVICES_HUB.blocks[0].h} />
        <div className="mt-5 lg:mt-10"><BlockColumns dark blocks={SERVICES_HUB.blocks[0].p.map((p, i) => ({ h: i === 0 ? "No more juggling suppliers" : "Full DMC support behind us", p: [p] }))} /></div>
        <LinkRow dark nav={nav} links={[{ label: "Planning guides", path: "/guides" }, ...regionalLinks,...CITIES.map((c) => ({ label: `Event production in ${c.name}`, path: cityPath(c.id) })), { label: "Production support for agencies", path: SUPPORT_PATH }]} />
      </Slide>
      <ProcessSection dark={false} />
      <EndingSection c={nav.c} dark />
    </main>
  );
}

// ── One service: /services/<id> ──────────────────────────
export function ServicePage({ id, nav }: { id: string; nav: NavProps }) {
  const s = serviceById(id);
  if (!s) return null;
  const route: Route = { page: "service", caseId: id };
  const cityLinks = s.cities.map((cid) => ({ label: `${s.name} in ${cityById(cid)!.name}`, path: cityPath(cid) }));
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} ctaLabel={id === "launch-events" ? "Plan Your Launch Event" : undefined} h1={s.h1} intro={s.intro} image={s.image} imageAlt={s.imageAlt} />
      <Slide dark={false} label="What to expect">
        <HeadRow dark={false} title="What to expect" />
        <div className="mt-5 lg:mt-10"><BlockColumns dark={false} blocks={s.blocks} /></div>
      </Slide>
      <Slide dark label="What we handle">
        <HeadRow dark title="What we handle" intro="Everything on this list comes from one team, with one production schedule and one contact."
          action={<a href="#contact" onClick={nav.linkClick(nav.toContact)} className={BTN}>{nav.c.ending.briefCta}</a>} />
        <div className="mt-5 lg:mt-10"><RuledList dark items={s.handle} /></div>
      </Slide>
      <ProcessSection dark={false} />
      <CasesSection ids={s.cases} nav={nav} dark title={id === "launch-events" ? "Related production work" : `${s.name}: our cases`} links={[...regionalLinks,...cityLinks, ...(SERVICE_EXTRA[id] ?? [])]} />
      <FaqSection faq={s.faq} dark={false} />
      <Slide dark label="More services">
        <HeadRow dark title="More services"
          action={<a href="/services" onClick={nav.linkClick(() => nav.go("/services"))} className={BTN}>All services</a>} />
        <div className="mt-5 lg:mt-10"><Tiles items={serviceTiles(id)} cols={4} nav={nav} /></div>
      </Slide>
      <EndingSection c={nav.c} />
    </main>
  );
}

// Extra links from each service to the guides and venue pages that help plan it
const SERVICE_EXTRA: Record<string, { label: string; path: string }[]> = {
  "gala-dinners": [{ label: "Unique event venues", path: VENUES_PATH }, { label: "Chinese shows for gala dinners", path: guidePath("chinese-cultural-performances-for-corporate-events") }, { label: "Choosing a venue in Shanghai", path: guidePath("event-venues-shanghai") }],
  conferences: [{ label: "Event venues in China", path: VENUES_PATH }, { label: "How to plan a corporate event in China", path: guidePath("how-to-plan-a-corporate-event-in-china") }, { label: "Event permits in China", path: guidePath("event-permits-china") }],
  "launch-events": [{ label: "How to organise a product launch", path: guidePath("product-launch-china") }, { label: "Find a venue", path: VENUES_PATH }],
  events: [{ label: "Launch events and product presentations", path: servicePath("launch-events") }, { label: "Unique event venues", path: VENUES_PATH }, { label: "How to organise a product launch", path: guidePath("product-launch-china") }, { label: "Best time for events in China", path: guidePath("best-time-for-events-in-china") }],
  "av-technical": [{ label: "Event permits in China", path: guidePath("event-permits-china") }, { label: "Event support for agencies", path: SUPPORT_PATH }],
  "shows-entertainment": [{ label: "Chinese cultural performances guide", path: guidePath("chinese-cultural-performances-for-corporate-events") }, { label: "Unique event venues", path: VENUES_PATH }],
  "exhibition-stands": [{ label: "Stand at the Canton Fair", path: guidePath("canton-fair-exhibition-stand") }, { label: "Stand at CIIE Shanghai", path: guidePath("ciie-exhibition-stand") }, { label: "Event permits in China", path: guidePath("event-permits-china") }],
};

// ── City: /event-production-<id> ─────────────────────────
export function CityPage({ id, nav }: { id: string; nav: NavProps }) {
  const city = cityById(id);
  if (!city) return null;
  const route: Route = { page: "city", caseId: id };
  const office = nav.c.team.offices.find((o) => o.id === city.officeId);
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} h1={city.h1} intro={city.intro} image={city.image} imageAlt={city.imageAlt} />
      <Slide dark={false} label={`About ${city.name}`}>
        <HeadRow dark={false} title={`Events in ${city.name}`} />
        <div className="mt-5 lg:mt-10"><BlockColumns dark={false} blocks={city.blocks} cols={2} /></div>
      </Slide>
      <Slide dark label="Venues">
        <HeadRow dark title="Venues we use" intro={`The kinds of venues we work with in ${city.name}, and what each is best for.`}
          action={venuesForCityPage(city.id).length === 1
            ? <a href={venuePath(venuesForCityPage(city.id)[0].id)} onClick={nav.linkClick(() => nav.go(venuePath(venuesForCityPage(city.id)[0].id)))} className={BTN}>See the venues</a>
            : undefined} />
        <div className="mt-5 lg:mt-10"><PointGrid dark items={city.venues.map((v) => ({ h: v.name, p: v.note }))} /></div>
        {venuesForCityPage(city.id).length > 1 && <LinkRow dark nav={nav} links={venuesForCityPage(city.id).map((v) => ({ label: `Event venues in ${v.city}`, path: venuePath(v.id) }))} />}
      </Slide>
      {office && (
        <Slide dark={false} label={`Our ${city.name} team`}>
          <HeadRow dark={false} title="The team behind your event" intro={office.intro}
            action={<a href="/team" onClick={nav.linkClick(() => nav.go("/team"))} className={BTN}>{nav.c.team.meetLabel}</a>} />
          <ul className="mt-5 lg:mt-10 grid grid-cols-2 min-[400px]:grid-cols-3 lg:grid-cols-6 gap-x-3 gap-y-4 lg:gap-x-4">
            {office.people.map((p) => (
              <li key={p.name}>
                <div className="cut-sm overflow-hidden bg-[#F0EDE6] aspect-[3/4] max-h-[calc((100svh-400px)*0.8)] lg:max-h-none">
                  <Picture src={p.photo} alt={`${p.full}, ${p.role}`} sizes="(min-width: 1024px) 220px, 33vw" className="w-full h-full object-cover object-top" />
                </div>
                <h3 className="display mt-2 lg:mt-3 text-[12px] lg:text-[16px] leading-tight">{p.name}</h3>
                <p className="mt-0.5 text-[11px] lg:text-[13px] leading-snug text-black/60">{p.role}</p>
              </li>
            ))}
          </ul>
        </Slide>
      )}
      <Slide dark label="Practical notes">
        <HeadRow dark title={`Planning an event in ${city.name}`} />
        <div className="mt-5 lg:mt-10"><PointGrid dark items={city.notes} /></div>
      </Slide>
      <CasesSection ids={city.cases} nav={nav} dark={false} title={`Our events in ${city.name}`}
        links={[...city.services.map((sid) => ({ label: serviceById(sid)!.name, path: servicePath(sid) })), { label: "Event management in China", path: "/services" }, { label: "Agency partnerships", path: SUPPORT_PATH }]} />
      <FaqSection faq={city.faq} dark />
      <EndingSection c={nav.c} />
    </main>
  );
}

// ── Event support: /event-support-china ──────────────────
export function SupportPage({ nav }: { nav: NavProps }) {
  const route: Route = { page: "support", caseId: null };
  const [plate, ...rest] = SUPPORT.blocks;
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} h1={SUPPORT.h1} intro={SUPPORT.intro} image={SUPPORT.image} imageAlt={SUPPORT.imageAlt} ctaLabel="Discuss production support" />
      <Slide dark={false} label="Who we work with">
        <HeadRow dark={false} title="Who we work with" />
        <div className="mt-5 lg:mt-10"><PointGrid dark={false} items={SUPPORT.whoFor} /></div>
      </Slide>
          <section data-bg="dark" data-free className="slide bg-black text-white px-6 lg:px-20" id="asia-pacific" aria-label="Asia Pacific">
            <div className="max-w-[1360px] mx-auto grid lg:grid-cols-2 gap-7 lg:gap-16 items-center">
              <img className="cut-lg w-full object-cover h-[26svh] lg:h-[58svh]" src="/assets/projects/conference-100-shanghai-1-1600.webp" loading="lazy" alt="Partner conference in Shanghai for 100 delegates"/>
              <div>
                <p className="font-bold mb-5 text-[color:var(--signal)]">SINGAPORE / SOUTHEAST ASIA</p>
                <h2 className="display text-balance" style={{fontSize:"clamp(2rem,4vw,4.3rem)"}}>Planning a China event from Southeast Asia?</h2>
                <p className="my-6 max-w-xl leading-relaxed">Bring us your client’s design or a regional meeting agenda. Our Shanghai team checks venues, plans the production and runs rehearsals and show day in China.</p>
                <div className="flex flex-wrap gap-4 items-center">
                  <a className="btn btn-brand cut-sm" href="/china-events-for-singapore-agencies">For Singapore agencies</a>
                  <a className="font-bold underline underline-offset-4" href="/apac-corporate-events-china">For APAC corporate teams ↗</a>
                </div>
              </div>
            </div>
          </section>
      <Slide dark={false} label={plate.h}>
        <HeadRow dark={false} title={plate.h} intro={plate.p[0]} />
        <div className="mt-5 lg:mt-10"><RuledList dark={false} items={plate.list ?? []} /></div>
      </Slide>
      <Slide dark label="Working with you">
        <HeadRow dark title="Working with you" />
        <div className="mt-5 lg:mt-10"><BlockColumns dark blocks={rest} /></div>
      </Slide>
      <ProcessSection dark={false} title="How a project runs" />
      <CasesSection ids={SUPPORT.cases} nav={nav} dark title="Events we've produced"
        links={[{ label: "Event production in Shanghai", path: cityPath("shanghai") }, { label: "Event management in China", path: "/services" }, ...SERVICES.map((s) => ({ label: s.name, path: servicePath(s.id) })), { label: "Event venues", path: VENUES_PATH }, { label: "Event permits in China", path: guidePath("event-permits-china") }, { label: "How to plan an event in China", path: guidePath("how-to-plan-a-corporate-event-in-china") }]} />
      <FaqSection faq={SUPPORT.faq} dark={false} />
      <EndingSection c={nav.c} dark />
    </main>
  );
}

// ── Guides hub: /guides ──────────────────────────────────
const LAUNCH_FAIR_GUIDES = ["product-launch-china", "canton-fair-exhibition-stand", "ciie-exhibition-stand"];
export function GuidesHubPage({ nav }: { nav: NavProps }) {
  const route: Route = { page: "guides", caseId: null };
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} h1={GUIDES_HUB.h1} intro={GUIDES_HUB.intro} image="/assets/content/themed-lantern-dinner.jpg" imageAlt="Long-table dinner under hanging lanterns in a themed Chinese restaurant" cta={false} />
      <Slide dark={false} label="Planning guides">
        <HeadRow dark={false} title="Planning guides" />
        <div className="mt-5 lg:mt-10"><Tiles nav={nav} cols={4} items={GUIDES.filter((g) => !LAUNCH_FAIR_GUIDES.includes(g.id)).map((g) => ({ href: guidePath(g.id), title: g.title, image: g.image, alt: g.imageAlt }))} /></div>
        <LinkRow dark={false} nav={nav} links={[{ label: "Unique event venues in China", path: VENUES_PATH }, ...VENUE_CITIES.map((x) => ({ label: `Event venues in ${x.city}`, path: venuePath(x.id) })), { label: "Event agency services", path: "/services" }]} />
      </Slide>
      <Slide dark label="Launches and trade fairs">
        <HeadRow dark title="Launches and trade fairs" />
        <div className="mt-5 lg:mt-10"><Tiles nav={nav} items={GUIDES.filter((g) => LAUNCH_FAIR_GUIDES.includes(g.id)).map((g) => ({ href: guidePath(g.id), title: g.title, image: g.image, alt: g.imageAlt }))} /></div>
      </Slide>
      <EndingSection c={nav.c} dark={false} />
    </main>
  );
}

// ── One guide: /guides/<id> ──────────────────────────────
export function GuidePage({ id, nav }: { id: string; nav: NavProps }) {
  const regional = regionalById(id);
  const g = regional ?? guideById(id);
  if (!g) return null;
  const route: Route = { page: "guide", caseId: id };
  const date = new Date(g.updated + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const related = [
    ...regionalLinks.filter(l=>l.path!==guidePath(id)),
    ...g.services.map((sid) => ({ label: serviceById(sid)!.name, path: servicePath(sid) })),
    ...g.cities.map((cid) => ({ label: `Event agency in ${cityById(cid)!.name}`, path: cityPath(cid) })),
    ...(g.venues ?? []).map((vid) => ({ label: `Event venues in ${venueCityById(vid)!.city}`, path: venuePath(vid) })),
    ...(g.venues?.length ? [] : [{ label: "Unique event venues in China", path: VENUES_PATH }]),
    { label: "Event support for agencies", path: SUPPORT_PATH },
  ];
  // two blocks per screen, white and black in turn
  const pairs: TextBlock[][] = [];
  for (let i = 0; i < g.blocks.length; i += 2) pairs.push(g.blocks.slice(i, i + 2));
  const nextDark = pairs.length % 2 === 1; // keeps the alternation going after the body
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} h1={g.h1} intro={g.intro} image={g.image} imageAlt={g.imageAlt} ctaLabel={regional ? (id === singapore ? "Discuss your China project" : "Plan your regional event")
        : id === "product-launch-china" ? "Plan Your Launch Event"
        : id.includes("event-venues") ? "Request a venue shortlist"
        : id.includes("exhibition-stand") ? "Discuss your stand"
        : id === "corporate-incentive-trips-china" ? "Plan an incentive trip"
        : "Discuss your event"}
        extra={regional ? undefined : <>Updated <time dateTime={g.updated}>{date}</time> · By the Stagency China team</>} />
      {pairs.map((pair, i) => (
        <Slide key={pair[0].h} dark={i % 2 === 1} label={pair[0].h}>
          <BlockColumns dark={i % 2 === 1} blocks={pair} cols={2} />
        </Slide>
      ))}
      <Slide dark={nextDark} label="Next steps">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-start">
          <h2 className="display trim-cap" style={{ fontSize: H2_SIZE }}>Keep reading</h2>
          <div>
            <h3 className={`trim-cap text-[12px] lg:text-[13px] font-bold ${nextDark ? "text-white/55" : "text-black/55"}`}>More guides</h3>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-6">
              {GUIDES.filter((x) => x.id !== id && (!regional || ["corporate-incentive-trips-china","china-event-brief-checklist","event-permits-china","event-venues-shanghai","product-launch-china","how-to-plan-a-corporate-event-in-china","planning-china-from-singapore"].includes(x.id))).sort((a,b)=>Number(b.services.some(s=>g.services.includes(s)))-Number(a.services.some(s=>g.services.includes(s)))).slice(0,10).map((o) => (
                <li key={o.id} className={`border-t-2 ${nextDark ? "border-white/40" : "border-black"} py-1.5 lg:py-2`}>
                  <a href={guidePath(o.id)} onClick={nav.linkClick(() => nav.go(guidePath(o.id)))} className="text-[13px] lg:text-[15px] font-bold hover:text-[color:var(--signal)] transition-colors">{o.title}</a>
                </li>
              ))}
            </ul>
            <LinkRow links={related} nav={nav} dark={nextDark} />
          </div>
        </div>
      </Slide>
      <CasesSection ids={g.cases} nav={nav} dark={!nextDark} title="From our cases" />
      <EndingSection c={nav.c} dark={nextDark} />
    </main>
  );
}

// ── Venues: /venues and /venues/<id> ─────────────────────
// One card per venue: a photo (or a quiet name plate until one arrives), where, what it is, size when known,
// why it stands out; a link when we've produced an event there
export function VenueGrid({ venues, dark, go, linkClick, caseHref = casePath, caseLabel = "Our event here" }: {
  venues: Venue[]; dark: boolean; go: (p: string) => void; linkClick: Click; caseHref?: (id: string) => string; caseLabel?: string;
}) {
  const wide = venues.length > 6;
  const four = wide || venues.length === 4;
  const cols = four ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const muted = dark ? "text-white/60" : "text-black/60";
  const photoH = wide ? "h-[clamp(52px,calc((100svh-632px)/2),140px)]" : "h-[clamp(60px,calc((100svh-600px)/2),160px)]";
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 ${cols} gap-x-6 lg:gap-x-8 gap-y-5 lg:gap-y-6`}>
      {venues.map((v) => (
        <li key={v.name}>
          <div className={`relative cut-sm overflow-hidden ${photoH} ${dark ? "bg-zinc-900" : "bg-[#F0EDE6]"}`}>
            {v.photo
              ? <Picture src={v.photo} alt={v.photoAlt ?? v.name} sizes={four ? "(min-width: 1024px) 25vw, 50vw" : "(min-width: 1024px) 33vw, 50vw"} className="absolute inset-0 w-full h-full object-cover" />
              : <span aria-hidden="true" className={`display absolute inset-0 flex items-end p-3 lg:p-4 leading-[0.95] ${dark ? "text-white/15" : "text-black/10"}`}
                  style={{ fontSize: "clamp(1.1rem, 2vw, 1.9rem)" }}>{v.zh ?? v.name}</span>}
          </div>
          <div className="mt-2.5 lg:mt-3">
            {v.area && <p className={`text-[11px] lg:text-[12px] font-bold ${muted}`}>{v.area}</p>}
            <h3 className="mt-0.5 text-[15px] lg:text-[16px] font-bold leading-tight">
              {v.name}{v.zh && <span lang="zh" className={`ml-1.5 text-[12px] font-normal ${muted}`}>{v.zh}</span>}
            </h3>
            <p className={`mt-1 text-[12px] lg:text-[13px] leading-snug ${muted}`}>{v.about}</p>
            {v.size && <p className="mt-1 text-[11px] lg:text-[12px] font-bold" style={{ color: "var(--signal)" }}>{v.size}</p>}
            {v.caseId && (
              <a href={caseHref(v.caseId)} onClick={linkClick(() => go(caseHref(v.caseId!)))}
                className="mt-1 inline-block text-[11px] lg:text-[12px] font-bold underline underline-offset-4 decoration-[color:var(--signal)] decoration-2 hover:text-[color:var(--signal)]">{caseLabel}</a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function VenuesHubPage({ nav }: { nav: NavProps }) {
  const route: Route = { page: "venues", caseId: null };
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} ctaLabel="Request a venue shortlist" h1={VENUES_HUB.h1} intro={VENUES_HUB.intro} image={VENUES_HUB.image} imageAlt={VENUES_HUB.imageAlt} />
      <Slide dark={false} label="Choose a city">
        <HeadRow dark={false} title="Choose a city" intro="Each list groups the venues by type, with sizes where we have them and links to the events we've produced there." />
        <div className="mt-5 lg:mt-10"><Tiles nav={nav} cols={4} items={VENUE_CITIES.map((v) => ({ href: venuePath(v.id), title: v.city, image: v.image, alt: v.imageAlt }))} /></div>
        <LinkRow dark={false} nav={nav} links={CITIES.map((c) => ({ label: `Event production in ${c.name}`, path: cityPath(c.id) }))} />
      </Slide>
      <EndingSection c={nav.c} dark />
    </main>
  );
}

export function VenueCityPage({ id, nav }: { id: string; nav: NavProps }) {
  const v = venueCityById(id);
  if (!v) return null;
  const route: Route = { page: "venue", caseId: id };
  const city = cityById(v.cityPage)!;
  const n = v.groups.length; // sections after the hero: groups, notes, cases, questions, contact
  const others = VENUE_CITIES.filter((x) => x.id !== id).map((x) => ({ label: `Event venues in ${x.city}`, path: venuePath(x.id) }));
  const related = [
    { label: `Event agency in ${city.name}`, path: cityPath(city.id) },
    ...(v.guide ? [{ label: guideById(v.guide)!.title, path: guidePath(v.guide) }] : []),
    { label: "Gala dinners", path: servicePath("gala-dinners") },
    { label: "Corporate events", path: servicePath("events") },
    { label: "Conferences", path: servicePath("conferences") },
    { label: "Launch events", path: servicePath("launch-events") },
    ...others,
  ];
  return (
    <main id="main-content">
      <PageHero route={route} nav={nav} ctaLabel="Request a venue shortlist" h1={venueTitle(v.id)} intro={v.intro} image={v.image} imageAlt={v.imageAlt} />
      {v.groups.map((g, i) => (
        <Slide key={g.h} dark={i % 2 === 1} label={g.h}>
          <HeadRow dark={i % 2 === 1} title={g.h} intro={g.intro} />
          <div className="mt-5 lg:mt-10"><VenueGrid venues={g.venues} dark={i % 2 === 1} go={nav.go} linkClick={nav.linkClick} /></div>
        </Slide>
      ))}
      <Slide dark={n % 2 === 1} label="Planning notes">
        <HeadRow dark={n % 2 === 1} title={`Booking a venue in ${v.city}`}
          intro="We are independent of these venues. We check dates and rules, book the space and produce the event in it."
          action={<a href="#contact" onClick={nav.linkClick(nav.toContact)} className={BTN}>{nav.c.ending.briefCta}</a>} />
        <div className="mt-5 lg:mt-10"><PointGrid dark={n % 2 === 1} items={v.notes} /></div>
        <LinkRow dark={n % 2 === 1} nav={nav} links={related} />
      </Slide>
      <CasesSection ids={v.cases} nav={nav} dark={n % 2 === 0} title={`Our events in ${v.city === "Shenzhen" ? "Shenzhen and Hong Kong" : v.city}`} />
      <FaqSection faq={v.faq} dark={n % 2 === 1} />
      <EndingSection c={nav.c} dark={n % 2 === 0} />
    </main>
  );
}

// ── Thank-you: /thank-you (not indexed) ──────────────────
export function ThanksPage({ nav }: { nav: NavProps }) {
  const f = nav.c.ending.form;
  return (
    <main id="main-content">
      <section data-bg="dark" className="slide bg-black text-white px-6 lg:px-20">
        <div className="max-w-[1360px] mx-auto">
          <TitleRow as="h1" title={f.sentTitle} size="clamp(2rem, 5vw, 4.4rem)" intro={f.sentBody} dark
            action={<div className="flex flex-wrap justify-end gap-3">
              <a href="/" onClick={nav.linkClick(() => nav.go("/"))} className="btn btn-ghost">Home page</a>
              <a href="/portfolio" onClick={nav.linkClick(() => nav.go("/portfolio"))} className="btn btn-brand cut-sm">{nav.c.hero.ctaSecondary}</a>
            </div>} />
        </div>
      </section>
    </main>
  );
}
