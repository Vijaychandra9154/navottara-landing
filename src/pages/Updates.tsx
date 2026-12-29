import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { updates } from "../content";
import { PageHero, Reveal, useMeta } from "../components/ui";

export default function Updates() {
  useMeta("Updates — Navottara Technologies", "News and updates about Navottara Technologies Private Limited.");

  return (
    <>
      <PageHero
        eyebrow="News & updates"
        title="Updates"
        lead="Verified company updates — incorporation, registrations, published research and confirmed partnerships as they happen."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <ol className="relative space-y-4 border-l border-white/10 pl-6 sm:pl-8">
            {updates.map((u, i) => (
              <Reveal key={u.title} delay={i * 70}>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute top-7 -left-[31px] h-3 w-3 rounded-full border-2 border-black bg-[#2997ff] sm:-left-[39px]"
                  />
                  <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#2997ff]/30 bg-[#0071e3]/15 px-2.5 py-1 text-[11px] font-semibold text-[#7cc0ff]">
                        {u.category}
                      </span>
                      <time className="text-xs text-neutral-500">{u.date}</time>
                    </div>
                    <h2 className="mt-3 text-xl font-bold tracking-tight text-white">{u.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">{u.summary}</p>
                    {u.to && (
                      <Link
                        to={u.to}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2997ff] hover:text-white"
                      >
                        Read more <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    )}
                  </article>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
