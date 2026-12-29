import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { areas, projects } from "../content";
import { AreaIcon, PageHero, Reveal, StageBadge, StatusPill, useMeta } from "../components/ui";
import { CtaBand } from "../components/blocks";

export default function Technology() {
  useMeta(
    "Technology & R&D — Navottara Technologies",
    "Technology areas at Navottara Technologies: advanced audio and earphone R&D, AI and intelligent systems, multisensory XR and human–computer interfaces, and sustainable, applied technology.",
  );

  return (
    <>
      <PageHero
        eyebrow="Technology & R&D"
        title="Technology areas"
        lead="Where Navottara directs its research and development effort. Each area shows its current status. These are fields of work — not finished products, commercial offerings or validated results."
      >
        <nav aria-label="Technology areas">
          <ul className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.id}>
                <a
                  href={`#${a.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-neutral-200 transition hover:border-[#2997ff]/50 hover:text-white"
                >
                  {a.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {areas.map((area, i) => {
        const related = projects.filter((p) => p.area === area.id);
        return (
          <section
            key={area.id}
            id={area.id}
            aria-labelledby={`${area.id}-title`}
            className="scroll-mt-24 border-b border-white/[0.06] py-16 sm:py-20"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid gap-10 lg:grid-cols-12">
                <Reveal className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#2997ff]">
                      <AreaIcon id={area.id} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-xs tracking-widest text-neutral-500">
                      {String(i + 1).padStart(2, "0")} / {String(areas.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 id={`${area.id}-title`} className="mt-5 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                    {area.title}
                  </h2>
                  <div className="mt-4">
                    <StatusPill status={area.status} />
                  </div>
                </Reveal>

                <Reveal delay={90} className="lg:col-span-7">
                  <p className="text-base leading-relaxed text-neutral-300">{area.description}</p>

                  <h3 className="mt-7 text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                    Topics of interest
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {area.focus.map((f) => (
                      <li
                        key={f}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-neutral-200"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>

                  {related.length > 0 && (
                    <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <h3 className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                        Public projects
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {related.map((p) => (
                          <li key={p.slug} className="flex flex-wrap items-center justify-between gap-2">
                            <Link
                              to={`/projects/${p.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#2997ff]"
                            >
                              {p.name} <ArrowRight className="h-4 w-4" aria-hidden />
                            </Link>
                            <StageBadge label="Research" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
