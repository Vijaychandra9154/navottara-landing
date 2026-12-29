import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  FlaskConical,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
  Usb,
  Waves,
} from "lucide-react";
import {
  aboutText,
  areas,
  collaborationWays,
  company,
  glance,
  method,
  projects,
  researchSections,
  updates,
} from "../content";
import { AreaIcon, ButtonLink, Reveal, SectionHeading, StatusPill, StageBadge, useMeta } from "../components/ui";

function SignalBars() {
  const heights = [30, 55, 42, 78, 60, 92, 48, 72, 36, 64, 50, 84, 40, 58, 32];
  return (
    <div aria-hidden className="flex h-12 items-center justify-center gap-1.5">
      {heights.map((h, i) => (
        <span
          key={i}
          className="w-1 origin-center rounded-full bg-gradient-to-t from-[#0071e3]/20 via-[#2997ff] to-white/80"
          style={{
            height: `${h}%`,
            animation: `bar-pulse ${1.1 + (i % 5) * 0.22}s ease-in-out ${(i % 7) * 0.12}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  useMeta(
    "Navottara Technologies — Practical, affordable technology, built through research",
    company.description,
  );

  const project = projects[0];

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[560px] w-[980px] -translate-x-1/2 rounded-full bg-[#0071e3]/25 blur-[140px] animate-orb" />
          <div className="absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-600/20 blur-[120px] animate-orb-alt" />
          <div className="absolute top-1/4 -right-32 h-[460px] w-[460px] rounded-full bg-sky-500/15 blur-[130px] animate-orb" />
          <div className="bg-grid absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-black" />
        </div>

        <div className="mx-auto max-w-6xl px-6 text-center">
          <Reveal>
            <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-wide text-neutral-300 backdrop-blur sm:rounded-full">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2997ff]" />
              Navottara Technologies · {company.tagline}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mx-auto mt-7 max-w-5xl text-5xl leading-[1.04] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Practical, affordable technology,{" "}
              <span className="bg-gradient-to-r from-[#2997ff] via-[#7cc0ff] to-white bg-clip-text text-transparent">
                built through research.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
              Navottara Technologies is an early-stage Indian technology company developing practical, affordable
              hardware and software innovations — starting with research in advanced audio, AI, multisensory interfaces
              and applied technology.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink to="/technology" className="animate-ring min-w-[220px]">
                Explore technology areas
              </ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10">
              <SignalBars />
            </div>
          </Reveal>

          <Reveal delay={340}>
            <dl className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl sm:grid-cols-4">
              {[
                { k: "Incorporated", v: "Sep 2026" },
                { k: "Research areas", v: "4" },
                { k: "Public projects", v: "1" },
                { k: "Stage reached", v: "Research" },
              ].map((s) => (
                <div key={s.k} className="bg-black/40 px-5 py-5">
                  <dd className="text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">{s.v}</dd>
                  <dt className="mt-1 text-[11px] font-semibold tracking-[0.14em] text-neutral-500 uppercase">{s.k}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── At a glance ───────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="At a glance"
              title="Navottara in brief"
              lead="The essentials for reviewers, collaborators and anyone evaluating the company."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {glance.map((g, i) => (
              <Reveal key={g.q} delay={i * 70}>
                <div className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] sm:p-7">
                  <h3 className="text-lg font-bold tracking-tight text-white">{g.q}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-400">{g.a}</p>
                  <Link
                    to={g.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2997ff] transition group-hover:gap-2.5"
                  >
                    {g.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Research areas ───────────────────────── */}
      <section className="relative py-20 sm:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0071e3]/10 blur-[140px]" />
        </div>
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Technology & R&D"
                title="Where Navottara directs its research."
                lead="Four fields of work. Each area shows its current status — these are fields of research interest, not finished products, commercial offerings or validated results."
              />
              <ButtonLink to="/technology" variant="secondary" className="shrink-0">
                All technology areas
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {areas.map((a, i) => (
              <Reveal key={a.id} delay={i * 70}>
                <Link
                  to={`/technology#${a.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2997ff]/40"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#0071e3]/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-[#2997ff]">
                      <AreaIcon id={a.id} className="h-6 w-6" />
                    </span>
                    <StatusPill status={a.status} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{a.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {a.focus.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-neutral-300"
                      >
                        {f}
                      </span>
                    ))}
                    {a.focus.length > 3 && (
                      <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-neutral-400">
                        +{a.focus.length - 3}
                      </span>
                    )}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2997ff] transition-all group-hover:gap-2.5">
                    Explore area <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Public project ───────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1220] via-[#07080c] to-black p-8 sm:p-12">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[#0071e3]/30 blur-[100px]" />
                <div className="bg-grid absolute inset-0 opacity-40" />
              </div>
              <div className="relative grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-bold tracking-[0.22em] text-[#2997ff] uppercase">Public project</p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{project.name}</h2>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <StageBadge label="Research" />
                    <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-neutral-300">
                      Advanced Audio / Earphone R&D
                    </span>
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-neutral-300">{project.summary}</p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                    A research-first process: reviewing the state of the art and the existing intellectual-property
                    landscape, and planning objective measurement, before any prototype is built. Technical details are
                    not published at this stage.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8">
                    <ButtonLink to={`/projects/${project.slug}`}>View project</ButtonLink>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative mx-auto aspect-square max-w-sm">
                    <div aria-hidden className="absolute inset-4 rounded-full border border-white/10 animate-spin-slow" />
                    <div aria-hidden className="absolute inset-10 rounded-full border border-[#2997ff]/20" />
                    <div aria-hidden className="absolute inset-16 rounded-full bg-[#0071e3]/20 blur-2xl" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="animate-float relative flex h-36 w-36 items-center justify-center rounded-[2rem] border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.02] shadow-2xl backdrop-blur-xl">
                        <Waves className="h-14 w-14 text-[#2997ff]" strokeWidth={1.4} aria-hidden />
                      </div>
                    </div>
                    <div className="absolute top-4 right-6 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[11px] font-semibold text-neutral-300 backdrop-blur">
                      <Usb className="mr-1 inline h-3 w-3 text-[#2997ff]" aria-hidden /> USB-C
                    </div>
                    <div className="absolute bottom-6 left-2 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[11px] font-semibold text-neutral-300 backdrop-blur">
                      Updated {project.updated}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── Method ───────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="R&D-first"
              title="Problem-driven, prototype-tested"
              lead="Understand the problem, test the idea, and only then build — the same method across every area."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {method.map((m, i) => (
              <Reveal key={m.title} delay={i * 70}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20">
                  <span className="bg-gradient-to-b from-white to-neutral-600 bg-clip-text text-4xl font-extrabold text-transparent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-base font-bold tracking-tight text-white">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Research record ───────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Research & innovation"
                title="An open record of what exists."
                lead="Research outputs are listed only when they are real and, for patents and publications, on public record. Empty sections stay visible and honest."
              />
              <div className="mt-7">
                <ButtonLink to="/research" variant="secondary">
                  Open research record
                </ButtonLink>
              </div>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {researchSections.slice(0, 6).map((s) => (
                  <div key={s.id} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                    <p className="text-sm font-bold text-white">{s.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-500">{s.emptyText}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Company facts ───────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Verified company facts"
              title="Registered, verified, on the record."
              lead="Legal and registration details published for due diligence and public verification."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: BadgeCheck, k: "Legal name", v: company.legalName },
              { icon: ShieldCheck, k: "CIN", v: company.cin },
              { icon: Layers, k: "Incorporated", v: company.incorporationDate },
              { icon: FlaskConical, k: "Udyam (MSME)", v: `${company.udyam.number} · ${company.udyam.category}` },
              { icon: MapPin, k: "Registered office", v: company.registeredOffice },
              { icon: Mail, k: "Official email", v: company.email, href: `mailto:${company.email}` },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.k} delay={i * 60}>
                  <div className="flex h-full gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#2997ff]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.16em] text-neutral-500 uppercase">{f.k}</p>
                      {f.href ? (
                        <a href={f.href} className="mt-1 block text-sm font-semibold break-words text-white hover:text-[#2997ff]">
                          {f.v}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-relaxed font-medium break-words text-neutral-200">{f.v}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink to="/company" variant="secondary">
                Company information
              </ButtonLink>
              <ButtonLink to="/updates" variant="ghost">
                Recent updates
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── Collaboration CTA ───────────────────────── */}
      <section className="py-20 pb-28 sm:py-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0071e3]/25 via-[#0a0f1c] to-black p-8 sm:p-12">
              <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#0071e3]/30 blur-[100px]" />
              <div className="relative grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-bold tracking-[0.22em] text-[#7cc0ff] uppercase">
                    Collaboration &amp; support
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                    Open to research, incubation and funding partners
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-neutral-300">
                    Navottara is an early-stage company. It is open to research collaboration, incubation support,
                    grant or investment funding, and technical partnerships for its R&amp;D work.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                    No grants, incubation places, investment or partnerships are claimed on this website. Any that are
                    confirmed will be announced on the Updates page.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink to="/contact">Contact the company</ButtonLink>
                    <ButtonLink to="/company" variant="secondary">
                      Company information
                    </ButtonLink>
                  </div>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                  {collaborationWays.map((w) => (
                    <li key={w.title} className="rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur">
                      <h3 className="text-sm font-bold text-white">{w.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{w.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-5 text-sm sm:flex-row">
              <p className="text-neutral-400">
                Latest update: <span className="text-white">{updates[0].title}</span> · {updates[0].date}
              </p>
              <Link to="/updates" className="inline-flex items-center gap-1.5 font-semibold text-[#2997ff] hover:text-white">
                All updates <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-neutral-600">
              {aboutText[1]}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
