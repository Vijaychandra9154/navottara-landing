import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { projects, researchSections } from "../content";
import { PageHero, Reveal, SectionHeading, StageBadge, useMeta } from "../components/ui";
import { CtaBand } from "../components/blocks";

export default function Research() {
  useMeta(
    "Research & Innovation — Navottara Technologies",
    "Research and innovation at Navottara Technologies: current research work, and the public record of prototypes, experiments, intellectual property, publications and collaborations.",
  );

  const inResearch = projects.filter((p) => p.stage === "research" || p.stage === "prototype");

  return (
    <>
      <PageHero
        eyebrow="Research & innovation"
        title="An honest record of research."
        lead="Research outputs — prototypes, experiments, intellectual property, publications, technical notes and collaborations — are listed here only when they are real and, for patents and publications, on public record."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Current research"
              title="Work in progress"
              lead="Public projects currently at the research or prototype stage. Technical detail is withheld while work may still be the subject of intellectual-property protection."
            />
          </Reveal>

          <div className="mt-10 grid gap-4">
            {inResearch.map((p) => (
              <Reveal key={p.slug}>
                <Link
                  to={`/projects/${p.slug}`}
                  className="group flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:-translate-y-0.5 hover:border-[#2997ff]/40 sm:flex-row sm:items-center sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StageBadge label="Research" />
                    </div>
                    <h3 className="mt-3 text-xl font-bold tracking-tight text-white group-hover:text-[#2997ff]">
                      {p.name}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-neutral-400">{p.summary}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-[#2997ff]" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="The record"
              title="Research outputs"
              lead="Each category is published as soon as there is something real to list. Until then, it stays visibly empty rather than implying progress."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {researchSections.map((s, i) => (
              <Reveal key={s.id} delay={i * 50}>
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-[#2997ff]" aria-hidden />
                    <h3 className="text-base font-bold text-white">{s.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{s.description}</p>
                  <p className="mt-4 rounded-xl border border-dashed border-white/10 bg-black/30 px-4 py-3 text-xs leading-relaxed text-neutral-500">
                    {s.emptyText}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Research partnerships are welcome"
        text="Navottara is open to joint work with academic institutions, research labs and individual researchers on related technical problems."
      />
    </>
  );
}
