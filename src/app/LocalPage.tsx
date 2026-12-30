// Russian and Italian inner pages (/ru/…, /it/…): services, cities, guides and case studies.
// Built from the same blocks as the English pages: one section per screen, black and white alternating,
// titles left with descriptions right, orange buttons on the right.
import { useState, type ReactNode } from "react";
import type { ContentType } from "./content";
import { IMGS } from "./images";
import { Accordion, CaseCard, EndingSection, ImageGallery, Picture, TitleRow, WeChatLink, withPartnerLink } from "./ui";
import { casePath } from "./routes";
import { VenueGrid } from "./InfoPages";
import { localPath, pageByKey, type Market } from "./seo/markets";
import type { LocalPage } from "./seo/local-types";

type Click = (fn: () => void) => (e: React.MouseEvent) => void;
const H2 = "clamp(1.7rem, 3.2vw, 3rem)";
const BTN = "btn btn-brand cut-sm shrink-0 !py-3 !text-[12px] lg:!text-[13px]";
const VENUE_CASE_LABEL: Record<string, string> = { ru: "Наше мероприятие здесь", it: "Il nostro evento qui" };
const VENUE_NOTES_TITLE: Record<string, string> = { ru: "Как мы бронируем площадки", it: "Come prenotiamo le location" };
const SVC_KEYS = ["svc:gala-dinners", "svc:conferences", "svc:events", "svc:av-technical", "svc:shows-entertainment", "svc:exhibition-stands"];
const CITY_KEYS = ["city:shanghai", "city:beijing", "city:shenzhen-hong-kong", "city:guangzhou"];
// Guides linked from each service and city page (keys shared by RU and IT; missing ones are skipped)
const GUIDE_LINKS: Record<string, string[]> = {
  "svc:gala-dinners": ["venues:shanghai", "venues:beijing", "guide:cultural-shows", "guide:chinese-new-year"],
  "svc:conferences": ["guide:conferences-forums", "guide:planning", "guide:business-trip", "guide:permits"],
  "svc:events": ["guide:team-building", "guide:product-launch", "guide:chinese-new-year", "guide:events-calendar-2027"],
  "svc:av-technical": ["guide:product-launch", "guide:conferences-forums", "guide:permits"],
  "svc:shows-entertainment": ["guide:cultural-shows", "guide:venues-shanghai"],
  "svc:exhibition-stands": ["guide:trade-fair-steps", "guide:canton-fair-stand", "guide:ciie-stand", "guide:stand-shanghai", "guide:events-calendar-2027"],
  "guide:trade-fair-steps": ["svc:exhibition-stands", "guide:canton-fair-stand", "guide:ciie-stand", "guide:events-calendar-2027"],
  "guide:canton-fair-stand": ["svc:exhibition-stands", "guide:canton-fair", "city:guangzhou"],
  "guide:ciie-stand": ["svc:exhibition-stands", "guide:stand-shanghai", "venues:shanghai"],
  "guide:stand-shanghai": ["svc:exhibition-stands", "guide:ciie-stand", "city:shanghai", "venues:shanghai"],
  "city:shanghai": ["venues:shanghai", "guide:venues-shanghai", "guide:events-calendar-2027", "guide:business-trip", "guide:choose-agency"],
  "city:beijing": ["venues:beijing", "guide:venues-beijing", "guide:team-building", "guide:business-trip", "guide:choose-agency"],
  "city:shenzhen-hong-kong": ["venues:shenzhen", "venues:hong-kong", "guide:canton-fair", "guide:business-trip", "guide:team-building", "guide:choose-agency"],
  "city:guangzhou": ["guide:canton-fair", "guide:business-trip", "guide:events-calendar-2027"],
  "venues:shanghai": ["city:shanghai", "guide:venues-shanghai", "venues:beijing", "guide:product-launch"],
  "venues:shenzhen": ["city:shenzhen-hong-kong", "venues:hong-kong", "city:guangzhou", "guide:product-launch"],
  "venues:hong-kong": ["city:shenzhen-hong-kong", "venues:shenzhen", "guide:canton-fair", "guide:team-building"],
  "venues:beijing": ["city:beijing", "guide:venues-beijing", "venues:shanghai", "guide:team-building"],
  "guide:venues-shanghai": ["venues:shanghai", "city:shanghai"],
  "guide:venues-beijing": ["venues:beijing", "city:beijing"],
  "guide:canton-fair": ["city:guangzhou", "guide:canton-fair-stand", "guide:business-trip", "svc:support"],
  "guide:business-trip": ["guide:canton-fair", "svc:support", "venues:beijing"],
  "guide:choose-agency": ["page:about", "guide:agency-vs-dmc", "guide:event-brief", "svc:support"],
  "page:about": ["guide:agency-vs-dmc", "guide:choose-agency", "svc:support", "guide:business-trip"],
  "guide:agency-vs-dmc": ["guide:choose-agency", "guide:event-brief", "guide:business-trip", "svc:support"],
  "guide:event-brief": ["guide:choose-agency", "guide:agency-vs-dmc", "guide:planning", "guide:events-calendar-2027"],
  "guide:product-launch": ["venues:shanghai", "venues:beijing", "svc:av-technical"],
  "guide:team-building": ["venues:beijing", "guide:business-trip"],
  "svc:support": ["guide:choose-agency", "guide:agency-vs-dmc", "guide:event-brief", "guide:permits"],
};

function Slide({ dark, label, top = false, children }: { dark: boolean; label: string; top?: boolean; children: ReactNode }) {
  return (
    <section data-bg={dark ? "dark" : "light"} aria-label={label}
      className={`slide slide-anim px-6 lg:px-20 ${top ? "slide-top [@media(max-height:760px)]:!pt-[calc(var(--nav-h)+2.5rem)]" : ""} ${dark ? "bg-black text-white" : "bg-white text-black"}`}>
      <div className="max-w-[1360px] mx-auto">{children}</div>
    </section>
  );
}

// Text columns under a rule (first rule orange)
function Columns({ blocks, dark, cols }: { blocks: { h: string; p: string[]; list?: string[] }[]; dark: boolean; cols?: string }) {
  const grid = cols ?? (blocks.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2");
  const muted = dark ? "text-white/70" : "text-black/70";
  return (
    <div className={`grid grid-cols-1 ${grid} gap-x-10 gap-y-6`}>
      {blocks.map((b, i) => (
        <div key={b.h} className="relative pt-3 lg:pt-5">
          <div className={`absolute top-0 left-0 right-0 h-[2px] ${i === 0 ? "bg-brand" : dark ? "bg-white/25" : "bg-black/20"}`} />
          <h3 className="text-[15px] lg:text-[19px] font-bold leading-tight">{b.h}</h3>
          {b.p.filter(Boolean).map((t) => (
            <p key={t.slice(0, 32)} className={`mt-2 lg:mt-3 text-[13px] lg:text-[14px] xl:text-[15px] [@media(max-height:760px)]:!text-[13px] leading-relaxed ${muted}`}>{withPartnerLink(t)}</p>
          ))}
          {b.list && (
            <ul className="mt-3 space-y-1.5">
              {b.list.map((li) => (
                <li key={li} className={`relative pl-4 [overflow-wrap:anywhere] text-[13px] lg:text-[14px] [@media(max-height:760px)]:!text-[12px] leading-relaxed ${muted}`}>
                  <span className="absolute left-0 top-[0.6em] w-1.5 h-1.5 bg-brand" aria-hidden="true" />{withPartnerLink(li)}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function Ruled({ items, dark }: { items: string[]; dark: boolean }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
      {items.map((it) => (
        <li key={it} className={`border-t-2 ${dark ? "border-white/40" : "border-black"} py-2.5 lg:py-3.5 text-[13px] lg:text-[16px] font-bold`}>{it}</li>
      ))}
    </ul>
  );
}

function Chips({ links, dark, go, linkClick }: { links: { label: string; path: string }[]; dark: boolean; go: (p: string) => void; linkClick: Click }) {
  if (!links.length) return null;
  return (
    <ul className="mt-5 lg:mt-8 flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.path}>
          <a href={l.path} onClick={linkClick(() => go(l.path))}
            className={`inline-block px-3 py-1.5 text-[12px] font-bold transition-colors ${dark ? "bg-white text-black" : "bg-black text-white"} hover:bg-[color:var(--signal)] hover:text-black`}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

// Photo cards linking to pages (other services, cities, guides)
function PageCards({ items, dark, go, linkClick, h }: {
  items: { path: string; title: string; text?: string; image: string; alt: string }[]; dark: boolean; go: (p: string) => void; linkClick: Click; h: string;
}) {
  return (
    <ul className={`grid grid-cols-1 min-[360px]:grid-cols-2 ${items.length > 3 ? "lg:grid-cols-3 xl:grid-cols-5" : "lg:grid-cols-3"} gap-x-4 lg:gap-x-6 gap-y-5`}>
      {items.map((it) => (
        <li key={it.path}>
          <a href={it.path} onClick={linkClick(() => go(it.path))} className="group block">
            <div className={`relative overflow-hidden cut-md bg-zinc-800 ${h}`}>
              <Picture src={it.image} alt={it.alt} sizes="(min-width: 1024px) 22vw, 50vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
            </div>
            <h3 className="mt-2.5 text-[14px] lg:text-[16px] font-bold leading-tight group-hover:text-[color:var(--signal)] transition-colors">{it.title}</h3>
            {it.text && <p className={`mt-1 text-[12px] lg:text-[13px] leading-relaxed line-clamp-2 ${dark ? "text-white/65" : "text-black/65"}`}>{it.text}</p>}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Crumbs({ m, page, go, linkClick }: { m: Market; page: LocalPage; go: (p: string) => void; linkClick: Click }) {
  const section = page.key === "page:about" ? [m.nav.about, "about"] : { service: [m.ui.services, "services"], city: [m.ui.cities, "cities"], guide: [m.ui.guides, "guides"], case: [m.ui.cases, "cases"], venues: [m.ui.cities, "cities"] }[page.kind];
  const items = [{ name: m.ui.home, path: m.path }, { name: section[0], path: `${m.path}#${section[1]}` }];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 lg:mb-6">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] lg:text-[13px] font-bold text-white/55">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            <a href={it.path} onClick={linkClick(() => go(it.path))} className="text-white/75 hover:text-[color:var(--signal)] transition-colors">{it.name}</a>
          </li>
        ))}
        <li className="flex items-center gap-2"><span aria-hidden="true">/</span><span aria-current="page" className="line-clamp-1">{page.nav}</span></li>
      </ol>
    </nav>
  );
}

// ── «О компании» (/ru/o-kompanii): руководство, команды офисов и фото ──
const RU_ROLES: Record<string, string> = {
  "CEO": "Генеральный директор", "Creative Director": "Креативный директор",
  "Digital Marketing Manager": "Менеджер по digital-маркетингу", "Project Manager": "Менеджер проектов",
  "Event Design Coordinator": "Координатор по дизайну мероприятий", "Vendor & Production Manager": "Менеджер по подрядчикам и продакшну",
  "Procurement Manager": "Менеджер по закупкам", "Logistics & Transportation Manager": "Менеджер по логистике и транспорту",
  "Tech & AV Specialist": "Специалист по технике и AV", "Procurement Coordinator": "Координатор по закупкам",
  "Senior Manager": "Старший менеджер", "Junior Project Manager": "Младший менеджер проектов",
  "Logistics & Transportation Coordinator": "Координатор по логистике и транспорту",
};
const RU_LEADERS: Record<string, { name: string; sub: string; bio: string }> = {
  "Dustin Chan": { name: "Дастин Чан", sub: "Основатель и генеральный менеджер New Imagination DMC China", bio: "Выпускник по специальности «Управление туризмом», более десяти лет в destination management. Дастин руководит New Imagination и курирует Stagency China — важную часть группы, помогая иностранным гостям открывать Китай за пределами привычного." },
  "Alex Altenkov": { name: "Александр Алтенков", sub: "Stagency China", bio: "Восемь лет в дизайне, продакшне мероприятий и креативном руководстве. Александр сочетает художественное видение со структурным планированием и управлением проектами и понимает и ожидания иностранных корпоративных клиентов, и устройство местного рынка Китая." },
};
const RU_OFFICES: Record<string, { title: string; tag: string; intro: string }> = {
  shanghai: { title: "Шанхай", tag: "Главный офис", intro: "Главный офис и креативный центр: управление проектами, дизайн мероприятий, продакшн и закупки для Шанхая и Восточного Китая. Адрес: Чжунъи Билдинг, корпус A, 34-й этаж, офис 3422, Наньцзин Вест Роуд, 580, район Цзинъань." },
  beijing: { title: "Пекин", tag: "Офис в Пекине", intro: "Команда в столице, Северный Китай: управление проектами, техника и AV, дизайн мероприятий, логистика и закупки — от городских бальных залов до Великой стены. Здесь работает наш русскоязычный менеджер проектов." },
  "southern-china": { title: "Шэньчжэнь и Гонконг", tag: "Большой залив", intro: "Команда в Шэньчжэне и Гонконге: Гонконг, Макао, Шэньчжэнь и Гуанчжоу. Местные сотрудники говорят на кантонском: управление проектами, дизайн мероприятий, продакшн и логистика." },
};

function AboutSlides({ c, page }: { c: ContentType; page: LocalPage }) {
  const b = (h: string) => page.blocks.filter((x) => x.h === h);
  const g1 = IMGS.getProject("great-wall-gala-beijing")?.gallery ?? [];
  const g2 = IMGS.getProject("conference-1000-beijing")?.gallery ?? [];
  const g3 = IMGS.getProject("gala-40-hongkong")?.gallery ?? [];
  const g4 = IMGS.getProject("dinner-200-beijing")?.gallery ?? [];
  const people = (dark: boolean, list: { name: string; full: string; role: string; photo: string }[]) => (
    <ul className={`mt-6 lg:mt-10 grid grid-cols-2 min-[400px]:grid-cols-3 ${list.length >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-5"} gap-x-3 gap-y-5 lg:gap-x-4`}>
      {list.map((p) => (
        <li key={p.name}>
          <div className="cut-sm overflow-hidden bg-[#F0EDE6] aspect-[3/4] max-h-[calc((100svh-360px)*0.8)] lg:max-h-[calc(100svh-470px)] mx-auto">
            <Picture src={p.photo} alt={`${p.full}, ${RU_ROLES[p.role] ?? p.role}`} sizes="(min-width: 1024px) 240px, 33vw" className="w-full h-full object-cover object-top" />
          </div>
          <h3 className="display mt-2.5 lg:mt-3 text-[13px] lg:text-[17px] leading-tight">{p.name}</h3>
          <p className={`mt-1 text-[11px] lg:text-[13px] leading-snug ${dark ? "text-white/60" : "text-black/60"}`}>{RU_ROLES[p.role] ?? p.role}</p>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      {/* Кто мы + группа: текст слева, фото справа */}
      <Slide dark={false} label="Кто мы">
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-6 items-center">
          <Columns blocks={[...b("Кто мы"), ...b("Группа New Imagination")]} dark={false} cols="lg:grid-cols-1" />
          <div className="grid grid-cols-2 gap-3 lg:gap-4 h-[clamp(200px,calc(100svh-260px),560px)]">
            {g1[0] && <div className="row-span-2 relative overflow-hidden cut-lg bg-zinc-200"><Picture src={g1[0]} alt="Гала-ужин у Великой стены в Пекине" sizes="(min-width: 1024px) 330px, 50vw" className="absolute inset-0 w-full h-full object-cover" /></div>}
            {g2[0] && <div className="relative overflow-hidden bg-zinc-200"><Picture src={g2[0]} alt="Конференция на 1 000 делегатов в Пекине" sizes="(min-width: 1024px) 330px, 50vw" className="absolute inset-0 w-full h-full object-cover" /></div>}
            {g3[0] && <div className="relative overflow-hidden bg-zinc-200"><Picture src={g3[0]} alt="Гала-ужин на крыше в Гонконге" sizes="(min-width: 1024px) 330px, 50vw" className="absolute inset-0 w-full h-full object-cover" /></div>}
          </div>
        </div>
      </Slide>

      {/* Руководство */}
      <Slide dark label="Руководство">
        <TitleRow title="Руководство" size={H2} intro="Проекты ведут люди, с которыми вы общаетесь напрямую." dark />
        <div className="mt-6 lg:mt-10 grid lg:grid-cols-2 gap-5 lg:gap-10">
          {c.team.leaders.map((l) => {
            const r = RU_LEADERS[l.name];
            return (
              <article key={l.name} className="grid grid-cols-[120px_1fr] sm:grid-cols-[200px_1fr] lg:grid-cols-[min(20vw,calc((100svh-420px)*0.75),300px)_1fr] gap-4 lg:gap-8 items-start border-t border-white/25 pt-4 lg:pt-6">
                <div className="cut-sm overflow-hidden bg-[#F0EDE6] aspect-[3/4]">
                  <Picture src={l.photo} alt={`${r?.name ?? l.name}, ${RU_ROLES[l.role] ?? l.role}`} sizes="(min-width: 1024px) 300px, 200px" className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <p className="text-[11px] lg:text-[13px] font-bold" style={{ color: "var(--signal)" }}>{RU_ROLES[l.role] ?? l.role}</p>
                  <h3 className="display mt-1 lg:mt-2" style={{ fontSize: "clamp(1.1rem, 2vw, 1.75rem)" }}>{r?.name ?? l.name}</h3>
                  <p className="mt-1 lg:mt-2 text-[12px] lg:text-[14px] font-bold text-white/85">{withPartnerLink(r?.sub ?? l.sub)}</p>
                  <p className="mt-2 lg:mt-4 text-[12px] lg:text-[14px] leading-relaxed text-white/65 max-w-[48ch]">{r?.bio ?? l.bio}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Slide>

      {/* Офисы и команды */}
      {c.team.offices.map((o, i) => {
        const r = RU_OFFICES[o.id];
        const dark = i % 2 === 1;
        return (
          <Slide key={o.id} dark={dark} label={r?.title ?? o.title}>
            <span className={`inline-block mb-3 lg:mb-4 text-[11px] lg:text-[12px] font-bold px-2.5 py-1 ${dark ? "bg-white text-black" : "bg-black text-white"}`}>{r?.tag ?? o.tag}</span>
            <TitleRow title={r?.title ?? o.title} size={H2} intro={r?.intro ?? o.intro} dark={dark} />
            {people(dark, o.people)}
          </Slide>
        );
      })}

      {/* Как мы работаем + контакты */}
      <Slide dark label="Как мы работаем">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-x-16 gap-y-6 items-center">
          <div className="relative overflow-hidden cut-lg bg-zinc-800 h-[clamp(180px,calc(100svh-300px),520px)] max-lg:hidden">
            {g4[0] && <Picture src={g4[0]} alt="Тематический корпоративный ужин на 200 гостей в Пекине" sizes="(min-width: 1024px) 600px, 100vw" className="absolute inset-0 w-full h-full object-cover" />}
          </div>
          <Columns blocks={[...b("Как мы работаем"), ...b("Контакты")]} dark cols="lg:grid-cols-2" />
        </div>
      </Slide>
    </>
  );
}

// The contact block at the end of every local page: brief form in the language, messengers and the people who speak it
export function LocalEnding({ c, m, dark }: { c: ContentType; m: Market; dark: boolean }) {
  return (
    <EndingSection c={c} dark={dark} text={{ ...m.ending }} form={m.form} lang={m.lang}
      hints={m.lang === "ru"
        ? { city: "Шанхай, Пекин…", dates: "например, май 2027", guests: "например, 250", choose: "Выберите…" }
        : { city: "Shanghai, Pechino…", dates: "es. maggio 2027", guests: "es. 250", choose: "Scegliete…" }}
      extra={
        <>
          <p className="mt-3 text-[12px] lg:text-[14px] font-medium flex flex-wrap items-center gap-x-3 gap-y-1">
            {m.ending.messengers}
            <a href={c.footer.messengers.whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">WhatsApp</a>
            <a href={c.footer.messengers.telegram} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">Telegram</a>
            <WeChatLink m={c.footer.messengers} className="font-bold underline underline-offset-4" ariaLabel="WeChat" title="WeChat">WeChat</WeChatLink>
          </p>
          <p className="mt-2 text-[11px] lg:text-[13px] font-medium">
            {m.lang === "ru" ? "Телефон: " : "Telefono: "}<a href="tel:+8613074156537" className="font-bold underline underline-offset-4">+86 130 7415 6537</a>
            {" · WhatsApp, Telegram: "}<a href="tel:+79375233037" className="font-bold underline underline-offset-4">+7 937 523 30 37</a>
            <span className="max-sm:hidden [@media(max-height:760px)]:hidden">{m.lang === "ru" ? " · Офис: Шанхай, Наньцзин Вест Роуд, 580, район Цзинъань" : " · Ufficio: Shanghai, 580 Nanjing West Road, Jing'an"}</span>
          </p>
          <div className="mt-4 lg:mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 [@media(max-height:760px)]:hidden max-sm:hidden">
            <p className="text-[12px] font-bold w-full -mb-1">{m.ui.contactTitle}</p>
            {m.ui.contacts.map((p) => (
              <div key={p.name} className="flex items-center gap-2.5">
                <Picture src={p.photo} alt={p.name} sizes="48px" className="w-11 h-11 lg:w-12 lg:h-12 object-cover rounded-full bg-black/10" />
                <div className="leading-tight">
                  <p className="text-[12px] lg:text-[13px] font-bold">{p.name}</p>
                  <p className="text-[11px] lg:text-[12px]">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      } />
  );
}

export function LocalPageView({ c, m, page, go, linkClick }: { c: ContentType; m: Market; page: LocalPage; go: (p: string) => void; linkClick: Click }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const toContact = linkClick(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }));
  const brief = <a href="#contact" onClick={toContact} className={BTN}>{m.nav.cta}</a>;
  const link = (key: string) => { const p = pageByKey(m, key); return p ? { path: localPath(m, p), page: p } : null; };

  // case cards: the localized case page when there is one, otherwise the English case
  const caseCards = (ids: string[]) => ids.map((id) => {
    const lp = link(`case:${id}`);
    const item = m.cases.items.find((x) => x.id === id);
    const project = IMGS.getProject(id);
    const href = lp?.path ?? casePath(id);
    return (
      <CaseCard key={id} title={item?.title ?? lp?.page.nav ?? id} sub={item?.sub ?? ""} tag={item?.stand ? m.cases.standTag : m.cases.tag}
        src={project?.preview || ""} video={project?.video} href={href} onClick={linkClick(() => go(href))} />
    );
  });
  const casesGrid = (ids: string[]) => (
    <div className="mt-6 lg:mt-10 grid grid-cols-1 sm:grid-cols-3 auto-rows-[clamp(140px,calc(100svh-420px),340px)] gap-3 lg:gap-5">{caseCards(ids.slice(0, 3))}</div>
  );
  const serviceCards = SVC_KEYS.filter((k) => k !== page.key).slice(0, 5).map((k) => link(k)).filter(Boolean).map((x) => ({ path: x!.path, title: x!.page.nav, image: x!.page.image, alt: x!.page.imageAlt }));
  const cityChips = CITY_KEYS.map((k) => link(k)).filter(Boolean).map((x) => ({ label: x!.page.nav, path: x!.path }));
  const serviceChips = SVC_KEYS.map((k) => link(k)).filter(Boolean).map((x) => ({ label: x!.page.nav, path: x!.path }));
  const guides = m.pages.filter((p) => p.kind === "guide" && p.key !== page.key && p.key !== "page:about");
  const guideChips = (GUIDE_LINKS[page.key] ?? []).map((k) => link(k)).filter(Boolean).map((x) => ({ label: x!.page.nav, path: x!.path }));
  // guide text in slides of two sections (three in the first slide when the count is odd, so none stands alone)
  const groups: LocalPage["blocks"][] = [];
  { const b = page.blocks; let i = 0; if (b.length % 2 === 1 && b.length >= 3) { groups.push(b.slice(0, 3)); i = 3; } for (; i < b.length; i += 2) groups.push(b.slice(i, i + 2)); }
  const afterGuide = (page.key === "page:about" ? 6 : groups.length) + (page.faq?.length ? 1 : 0);
  const isCase = page.kind === "case";
  const project = isCase ? IMGS.getProject(page.caseId!) : undefined;
  const photos = (project?.gallery ?? []).slice(0, 6);

  const hero = (
    <section data-bg="dark" className="slide slide-anim bg-black text-white px-6 lg:px-20">
      <div className="max-w-[1360px] mx-auto">
        <Crumbs m={m} page={page} go={go} linkClick={linkClick} />
        <TitleRow as="h1" title={page.h1} size={page.h1.length > 40 ? "clamp(1.6rem, 3.1vw, 2.9rem)" : "clamp(1.9rem, 4vw, 3.8rem)"} intro={page.intro} dark
          note={page.kind === "guide" && page.key !== "page:about" ? <>{m.ui.updated}: <time dateTime={page.updated}>{new Date(page.updated + "T00:00:00Z").toLocaleDateString(m.htmlLang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></> : undefined}
          action={page.kind === "guide" ? undefined : brief} />
        {page.facts && (
          <dl className="mt-5 lg:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3">
            {page.facts.map((f) => (
              <div key={f.label} className="border-t-2 border-white/30 pt-2">
                <dt className="text-[11px] lg:text-[12px] font-bold text-white/55">{f.label}</dt>
                <dd className="m-0 text-[14px] lg:text-[17px] font-bold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className={`relative mt-6 lg:mt-10 cut-lg overflow-hidden bg-zinc-900 ${page.facts
          ? "h-[clamp(140px,calc(100svh-620px),520px)] lg:h-[clamp(130px,calc(100svh-600px),520px)]"
          : "h-[clamp(160px,calc(100svh-540px),560px)] lg:h-[clamp(150px,calc(100svh-520px),560px)]"}`}>
          <Picture src={page.image} alt={page.imageAlt} loading="eager" sizes="(min-width: 1440px) 1360px, 100vw" className={`absolute inset-0 w-full h-full object-cover ${page.image.includes("who-we-are-team") ? "object-[center_88%]" : ""}`} />
        </div>
      </div>
    </section>
  );

  const faq = (dark: boolean) => page.faq?.length ? (
    <Slide dark={dark} label={m.ui.faq} top>
      <div className="grid lg:grid-cols-4 gap-x-10 gap-y-5">
        <h2 className="display trim-cap lg:col-span-2" style={{ fontSize: H2 }}>{m.ui.faq}</h2>
        <div className="lg:col-span-2"><Accordion items={page.faq} dark={dark} /></div>
      </div>
    </Slide>
  ) : null;

  return (
    <main id="main-content" lang={m.htmlLang}>
      {lightbox !== null && (
        <ImageGallery images={project?.gallery ?? []} video={project?.video ?? null} poster={project?.poster ?? project?.preview} startIndex={lightbox}
          title={page.nav} subtitle={page.facts?.map((f) => f.value).join(", ")} onClose={() => setLightbox(null)} />
      )}
      {hero}

      {page.kind === "venues" && page.groups && (
        <>
          {page.groups.map((g, i) => (
            <Slide key={g.h} dark={i % 2 === 1} label={g.h}>
              <TitleRow title={g.h} size={H2} intro={g.intro} dark={i % 2 === 1} />
              <div className="mt-5 lg:mt-10">
                <VenueGrid venues={g.venues} dark={i % 2 === 1} go={go} linkClick={linkClick}
                  caseHref={(id) => link(`case:${id}`)?.path ?? casePath(id)} caseLabel={VENUE_CASE_LABEL[m.lang] ?? "Our event here"} />
              </div>
            </Slide>
          ))}
          <Slide dark={page.groups.length % 2 === 1} label={page.blocks[0]?.h ?? m.ui.more}>
            <TitleRow title={VENUE_NOTES_TITLE[m.lang] ?? "Booking a venue"} size={H2} dark={page.groups.length % 2 === 1} action={brief} />
            <div className="mt-5 lg:mt-10"><Columns blocks={page.blocks} dark={page.groups.length % 2 === 1} cols="lg:grid-cols-2 xl:grid-cols-4" /></div>
            <Chips links={[...guideChips, ...serviceChips.slice(0, 3)]} dark={page.groups.length % 2 === 1} go={go} linkClick={linkClick} />
          </Slide>
          {page.cases && (
            <Slide dark={page.groups.length % 2 === 0} label={m.ui.related}>
              <TitleRow title={m.ui.related} size={H2} dark={page.groups.length % 2 === 0} />
              {casesGrid(page.cases)}
            </Slide>
          )}
          {faq(page.groups.length % 2 === 1)}
          <LocalEnding c={c} m={m} dark={page.groups.length % 2 === 0} />
        </>
      )}

      {page.kind === "service" && (
        <>
          <Slide dark={false} label={m.ui.expect}>
            <TitleRow title={m.ui.expect} size={H2} dark={false} />
            <div className="mt-5 lg:mt-10"><Columns blocks={page.blocks} dark={false} /></div>
          </Slide>
          {page.list && (
            <Slide dark label={page.list.title}>
              <TitleRow title={page.list.title} size={H2} intro={m.ui.handleIntro} dark action={brief} />
              <div className="mt-5 lg:mt-10"><Ruled items={page.list.items} dark /></div>
            </Slide>
          )}
          <Slide dark={false} label={m.process.title}>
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
          {page.cases && (
            <Slide dark label={m.ui.related}>
              <TitleRow title={m.ui.related} size={H2} dark />
              {casesGrid(page.cases)}
              <Chips links={[...cityChips, ...guideChips]} dark go={go} linkClick={linkClick} />
            </Slide>
          )}
          {faq(false)}
          <Slide dark label={m.ui.moreServices}>
            <TitleRow title={m.ui.moreServices} size={H2} dark />
            <div className="mt-6 lg:mt-10"><PageCards items={serviceCards} dark go={go} linkClick={linkClick} h="h-[clamp(90px,calc(100svh-520px),260px)]" /></div>
          </Slide>
          <LocalEnding c={c} m={m} dark={false} />
        </>
      )}

      {page.kind === "city" && (
        <>
          <Slide dark={false} label={m.ui.aboutCity}>
            <TitleRow title={m.ui.aboutCity} size={H2} dark={false} />
            <div className="mt-5 lg:mt-10"><Columns blocks={page.blocks} dark={false} /></div>
            <Chips links={[...serviceChips, ...guideChips]} dark={false} go={go} linkClick={linkClick} />
          </Slide>
          {page.list && (
            <Slide dark label={page.list.title}>
              <TitleRow title={page.list.title} size={H2} dark action={brief} />
              <div className="mt-5 lg:mt-10"><Ruled items={page.list.items} dark /></div>
            </Slide>
          )}
          {page.cases && (
            <Slide dark={false} label={m.ui.related}>
              <TitleRow title={m.ui.related} size={H2} dark={false} />
              {casesGrid(page.cases)}
            </Slide>
          )}
          {faq(true)}
          <Slide dark={false} label={m.ui.otherCities}>
            <TitleRow title={m.ui.otherCities} size={H2} dark={false} />
            <div className="mt-6 lg:mt-10">
              <PageCards dark={false} go={go} linkClick={linkClick} h="h-[clamp(120px,calc(100svh-480px),340px)]"
                items={CITY_KEYS.filter((k) => k !== page.key).map((k) => link(k)).filter(Boolean).map((x) => ({ path: x!.path, title: x!.page.nav, text: x!.page.intro, image: x!.page.image, alt: x!.page.imageAlt }))} />
            </div>
          </Slide>
          <LocalEnding c={c} m={m} dark />
        </>
      )}

      {page.key === "page:about" && <AboutSlides c={c} page={page} />}
      {page.kind === "guide" && (
        <>
          {page.key !== "page:about" && groups.map((g, i) => (
            <Slide key={g[0].h} dark={i % 2 === 1} label={g[0].h}>
              <Columns blocks={g} dark={i % 2 === 1} cols={g.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"} />
            </Slide>
          ))}
          {faq(page.key === "page:about" ? false : groups.length % 2 === 1)}
          <Slide dark={afterGuide % 2 === 1} label={m.ui.guidesTitle}>
            <TitleRow title={m.ui.guidesTitle} size={H2} intro={m.ui.guidesIntro} dark={afterGuide % 2 === 1} action={brief} />
            <div className="mt-6 lg:mt-10">
              <PageCards dark={afterGuide % 2 === 1} go={go} linkClick={linkClick} h="h-[clamp(110px,calc(100svh-500px),300px)]"
                items={[
                  ...guides.map((g) => ({ path: localPath(m, g), title: g.nav, text: g.intro, image: g.image, alt: g.imageAlt })),
                  ...["svc:gala-dinners", "svc:conferences"].map((k) => link(k)).filter(Boolean).map((x) => ({ path: x!.path, title: x!.page.nav, text: x!.page.intro, image: x!.page.image, alt: x!.page.imageAlt })),
                ].slice(0, 3)} />
            </div>
            <Chips links={guideChips} dark={afterGuide % 2 === 1} go={go} linkClick={linkClick} />
          </Slide>
          <LocalEnding c={c} m={m} dark={afterGuide % 2 === 0} />
        </>
      )}

      {isCase && (
        <>
          <Slide dark={false} label={m.ui.story}>
            <TitleRow title={m.ui.story} size={H2} dark={false} />
            <div className="mt-5 lg:mt-10"><Columns blocks={page.blocks} dark={false} /></div>
          </Slide>
          {photos.length > 0 && (
            <Slide dark label={m.ui.gallery}>
              <TitleRow title={m.ui.gallery} size={H2} dark />
              <ul className="mt-6 lg:mt-10 grid grid-cols-2 lg:grid-cols-3 auto-rows-[clamp(90px,calc((100svh-380px)/2),300px)] gap-2 lg:gap-4">
                {photos.map((src, i) => (
                  <li key={src}>
                    <button type="button" onClick={() => setLightbox(i)} className="group relative block w-full h-full overflow-hidden bg-zinc-800" aria-label={`${page.nav}: ${i + 1}`}>
                      <Picture src={src} alt={`${page.nav}, ${i + 1}`} sizes="(min-width: 1024px) 30vw, 50vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    </button>
                  </li>
                ))}
              </ul>
            </Slide>
          )}
          {page.list && (
            <Slide dark={false} label={page.list.title}>
              <TitleRow title={page.list.title} size={H2} dark={false} action={brief} />
              <div className="mt-5 lg:mt-10"><Ruled items={page.list.items} dark={false} /></div>
              <Chips links={serviceChips} dark={false} go={go} linkClick={linkClick} />
            </Slide>
          )}
          {page.cases && (
            <Slide dark label={m.ui.moreCases}>
              <TitleRow title={m.ui.moreCases} size={H2} dark />
              {casesGrid(page.cases)}
            </Slide>
          )}
          <LocalEnding c={c} m={m} dark={false} />
        </>
      )}
    </main>
  );
}
