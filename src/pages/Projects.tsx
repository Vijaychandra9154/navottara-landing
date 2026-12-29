import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ClipboardList, FlaskConical, Layers, Usb } from "lucide-react";
import { areas, projects, stages } from "../content";
import { ButtonLink, PageHero, Reveal, SectionHeading, StageBadge, useMeta } from "../components/ui";
import { BackLink, CtaBand } from "../components/blocks";

export function ProjectsPage() {
  useMeta(
    "Projects — Navottara Technologies",
    "Public projects at Navottara Technologies, listed with their technology area and the stage they have actually reached.",
  );

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Public projects"
        lead="Public projects are listed with their technology area and the stage they have actually reached. Technical detail is withheld while work may still be the subject of intellectual-property protection."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-5">
            {projects.map((p, i) => {
              const area = areas.find((a) => a.id === p.area);
              return (
                <Reveal key={p.slug} delay={i * 80}>
                  <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-7 transition-all duration-300 hover:border-[#2997ff]/40 sm:p-9">
                    <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#0071e3]/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative flex flex-wrap items-center gap-2">
                      <StageBadge label="Research" />
                      <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-neutral-300">
                        {area?.title}
                      </span>
                    </div>
                    <h2 className="relative mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      <Link to={`/projects/${p.slug}`} className="hover:text-[#2997ff]">
                        {p.name}
                      </Link>
                    </h2>
                    <p className="relative mt-3 max-w-3xl text-base leading-relaxed text-neutral-300">{p.summary}</p>
                    <div className="relative mt-5 flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-neutral-500">Last updated {p.updated}</span>
                      <Link
                        to={`/projects/${p.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2997ff] transition-all group-hover:gap-2.5"
                      >
                        View project <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-neutral-500">
              Only projects cleared for public disclosure appear here. Public descriptions are deliberately high-level:
              technical details are not published at this stage.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useMeta(
    project ? `${project.name} — Navottara Technologies` : "Project — Navottara Technologies",
    project?.summary,
  );

  if (!project) return <Navigate to="/projects" replace />;

  const area = areas.find((a) => a.id === project.area);
  const stage = stages.find((s) => s.id === project.stage);

  return (
    <>
      <PageHero eyebrow={`Public project · ${area?.title ?? ""}`} title={project.name} lead={project.summary}>
        <div className="flex flex-wrap items-center gap-2">
          <StageBadge label="Research" />
          <span className="text-xs text-neutral-500">Last updated {project.updated}</span>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <BackLink to="/projects" label="All projects" />

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <Reveal>
                <div>
                  <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
                    <ClipboardList className="h-5 w-5 text-[#2997ff]" aria-hidden /> The problem
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-neutral-300">{project.problem}</p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
                    <FlaskConical className="h-5 w-5 text-[#2997ff]" aria-hidden /> Approach
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-neutral-300">{project.approach}</p>
                  <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-neutral-400">
                    Technical details are not published at this stage. Public descriptions are deliberately
                    high-level — no geometry, component choices, suppliers, measurements or architecture decisions are
                    disclosed.
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
                    <Layers className="h-5 w-5 text-[#2997ff]" aria-hidden /> Technologies
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-neutral-200"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Stage</p>
                  <p className="mt-2 flex items-center gap-2 text-2xl font-extrabold tracking-tight">
                    <Usb className="h-5 w-5 text-[#2997ff]" aria-hidden /> Research
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{stage?.description}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Technology area</p>
                  <p className="mt-2 text-sm font-semibold text-white">{area?.title}</p>
                  <Link to={`/technology#${area?.id}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2997ff] hover:text-white">
                    View area <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="text-sm leading-relaxed text-neutral-400">
                    Interested in this line of work? We welcome research and technical partnership enquiries.
                  </p>
                  <div className="mt-4">
                    <ButtonLink to="/contact">Contact the company</ButtonLink>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Keep exploring" title="More about Navottara" />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/technology" variant="secondary">
              Technology areas
            </ButtonLink>
            <ButtonLink to="/research" variant="secondary">
              Research record
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Contact
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
