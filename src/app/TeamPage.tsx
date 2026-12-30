import { careerLinks } from "./Careers";
// Team page: /team — leadership, then one screen per office
import type { ContentType } from "./content";
import { EndingSection, Picture, TitleRow } from "./ui";
import type { NavProps } from "./InfoPages";

// Each office links to its city's events and venues
const OFFICE_LINKS: Record<string, { label: string; path: string }[]> = {
  shanghai: [{ label: "Our events in Shanghai", path: "/event-production-shanghai" }, { label: "Shanghai venues", path: "/venues/shanghai" }],
  beijing: [{ label: "Our events in Beijing", path: "/event-production-beijing" }, { label: "Beijing venues", path: "/venues/beijing" }],
  "southern-china": [{ label: "Our events in Shenzhen & Hong Kong", path: "/event-production-shenzhen-hong-kong" }, { label: "Shenzhen venues", path: "/venues/shenzhen" }, { label: "Hong Kong venues", path: "/venues/hong-kong" }],
};

type Office = ContentType["team"]["offices"][number];

function OfficeSection({ office, dark, nav }: { office: Office; dark: boolean; nav: NavProps }) {
  const n = office.people.length;
  // one row on desktop (5 or 6 portraits), three across on phones and tablets
  const cols = n >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-5";
  return (
    <section id={office.id} data-bg={dark ? "dark" : "light"}
      className={`slide slide-anim px-6 lg:px-20 ${dark ? "bg-black text-white" : "bg-white text-black"}`}
      aria-labelledby={`${office.id}-heading`}>
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-wrap items-center gap-2 mb-3 lg:mb-4">
          <span className={`inline-block text-[11px] lg:text-[12px] font-bold px-2.5 py-1 ${dark ? "bg-white text-black" : "bg-black text-white"}`}>{office.tag}</span>
          {(OFFICE_LINKS[office.id] ?? []).map((l) => (
            <a key={l.path} href={l.path} onClick={nav.linkClick(() => nav.go(l.path))}
              className={`inline-block text-[11px] lg:text-[12px] font-bold px-2.5 py-1 underline underline-offset-4 decoration-[color:var(--signal)] hover:text-[color:var(--signal)] transition-colors`}>{l.label}</a>
          ))}
        </div>
        <TitleRow id={`${office.id}-heading`} title={office.title} size="clamp(1.9rem, 4vw, 3.6rem)" intro={office.intro} dark={dark} />
        <ul className={`mt-6 lg:mt-12 grid grid-cols-2 min-[400px]:grid-cols-3 ${cols} gap-x-3 gap-y-5 lg:gap-x-4`}>
          {office.people.map((p) => (
            <li key={p.name}>
              <div className="cut-sm overflow-hidden bg-[#F0EDE6] aspect-[3/4] max-h-[calc((100svh-330px)*0.82)] lg:max-h-none mx-auto">
                <Picture src={p.photo} alt={`${p.full}, ${p.role}`} sizes="(min-width: 1024px) 260px, 33vw"
                  className="w-full h-full object-cover object-top" />
              </div>
              <h3 className="display mt-2.5 lg:mt-4 text-[13px] lg:text-[18px] leading-tight">{p.name}</h3>
              <p className={`mt-1 text-[11px] lg:text-[13px] leading-snug ${dark ? "text-white/60" : "text-black/60"}`}>{p.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TeamPage({ c, nav }: { c: ContentType; nav: NavProps }) {
  const t = c.team;
  return (
    <main id="main-content">
      {/* Title + leadership */}
      <section data-bg="dark" className="slide slide-anim bg-black text-white px-6 lg:px-20" aria-labelledby="team-heading">
        <div className="max-w-[1360px] mx-auto">
          <TitleRow as="h1" id="team-heading" title={t.headline} size="clamp(2.2rem, 4.8vw, 4.6rem)" intro={t.intro} dark action={<a href="/careers" className="btn btn-brand cut-sm">Explore careers</a>} />
          <h2 className="mt-7 lg:mt-10 text-[12px] lg:text-[13px] font-bold text-white/50">{t.leadershipLabel}</h2>
          <div className="mt-3 lg:mt-5 grid lg:grid-cols-2 gap-5 lg:gap-10">
            {t.leaders.map((l) => (
              <article key={l.name} className="grid grid-cols-[132px_1fr] sm:grid-cols-[220px_1fr] lg:grid-cols-[min(23vw,calc((100svh-400px)*0.75),340px)_1fr] gap-4 lg:gap-8 items-start border-t border-white/25 pt-4 lg:pt-6">
                <div className="cut-sm overflow-hidden bg-[#F0EDE6] aspect-[3/4]">
                  <Picture src={l.photo} alt={`${l.name}, ${l.role}`} sizes="(min-width: 1024px) 340px, 220px"
                    className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <p className="text-[11px] lg:text-[13px] font-bold" style={{ color: "var(--signal)" }}>{l.role}</p>
                  <h3 className="display mt-1 lg:mt-2" style={{ fontSize: "clamp(1.1rem, 2vw, 1.75rem)" }}>{l.name}</h3>
                  <p className="mt-1 lg:mt-2 text-[12px] lg:text-[14px] font-bold text-white/85">
                    {l.subLink ? (
                      <>
                        {l.sub.split(l.subLink)[0]}
                        <a href={c.newImaginationUrl} target="_blank" rel="noopener noreferrer"
                          className="underline decoration-[color:var(--signal)] decoration-2 underline-offset-4 hover:text-[color:var(--signal)] transition-colors">{l.subLink}</a>
                        {l.sub.split(l.subLink)[1]}
                      </>
                    ) : l.sub}
                  </p>
                  <p className="mt-2 lg:mt-4 text-[12px] lg:text-[14px] leading-relaxed text-white/65 max-w-[48ch]">{l.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {t.offices.map((o, i) => <OfficeSection key={o.id} office={o} dark={i % 2 === 1} nav={nav} />)}

      <section data-bg="dark" className="slide bg-black text-white px-6 lg:px-20" aria-labelledby="team-careers">
        <div className="max-w-[1360px] mx-auto w-full">
          <h2 id="team-careers" className="display mb-10" style={{fontSize:"clamp(2rem,4vw,4rem)"}}>Careers in event production</h2>
          <nav aria-label="Explore roles" className="grid md:grid-cols-2 gap-x-12">
            {careerLinks.map(({title,id}) => (
              <a key={id} className="flex justify-between items-center py-5 border-t border-white font-bold text-lg hover:text-[color:var(--signal)]" href={"/careers#"+id}>
                {title}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
      <EndingSection c={c} />
    </main>
  );
}
