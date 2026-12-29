import { Target, Telescope } from "lucide-react";
import { aboutText, areas, mission, method, vision } from "../content";
import { ButtonLink, PageHero, Reveal, SectionHeading, useMeta } from "../components/ui";
import { CompanyFacts, CtaBand } from "../components/blocks";

export default function About() {
  useMeta(
    "About — Navottara Technologies",
    "About Navottara Technologies Private Limited: an early-stage Indian technology R&D company developing practical, affordable hardware and software.",
  );

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A technology R&D company, built in India."
        lead="Navottara Technologies develops practical, affordable hardware and software innovations, starting from research into well-defined problems and carrying the most promising work toward products."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#2997ff] uppercase">The company</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">What Navottara is</h2>
            </Reveal>
            <Reveal delay={90} className="space-y-5 text-base leading-relaxed text-neutral-300 lg:col-span-7">
              <p>{aboutText[0]}</p>
              <p>{aboutText[1]}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {areas.map((a) => (
                  <span
                    key={a.id}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-neutral-200"
                  >
                    {a.short}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="border-y border-white/[0.06] bg-white/[0.015] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8">
                <Target className="h-6 w-6 text-[#2997ff]" aria-hidden />
                <p className="mt-5 text-[11px] font-bold tracking-[0.22em] text-neutral-500 uppercase">Mission</p>
                <p className="mt-2 text-2xl leading-snug font-bold tracking-tight text-white">{mission}</p>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8">
                <Telescope className="h-6 w-6 text-[#2997ff]" aria-hidden />
                <p className="mt-5 text-[11px] font-bold tracking-[0.22em] text-neutral-500 uppercase">Vision</p>
                <p className="mt-2 text-2xl leading-snug font-bold tracking-tight text-white">{vision}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Method */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="R&D-first"
              title="Problem-driven, prototype-tested"
              lead="Understand the problem, test the idea, and only then build — the same method across every area."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {method.map((m, i) => (
              <Reveal key={m.title} delay={i * 60}>
                <div className="flex h-full gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                  <span className="bg-gradient-to-b from-white to-neutral-600 bg-clip-text text-3xl font-extrabold text-transparent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-white">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">{m.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company facts */}
      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Company information"
              title="On the record"
              lead="Legal and registration details for due diligence and public verification."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-10">
              <CompanyFacts />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8">
              <ButtonLink to="/company" variant="secondary">
                Company information
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
