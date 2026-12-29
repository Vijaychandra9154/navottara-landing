import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { company } from "../content";
import { PageHero, Reveal, useMeta } from "../components/ui";
import { CompanyFacts } from "../components/blocks";

const linkClass = "font-semibold text-[#2997ff] underline-offset-4 hover:text-white hover:underline";

export default function Company() {
  useMeta(
    `Company information — ${company.legalName}`,
    `Legal and registration information for ${company.legalName}, an Indian private limited company.`,
  );

  return (
    <>
      <PageHero
        eyebrow="Company information"
        title={company.legalName}
        lead={`Legal and registration details for ${company.displayName}, published for due diligence and public verification.`}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="max-w-3xl text-base leading-relaxed text-neutral-300">
              On this website, “{company.displayName}” refers to {company.legalName}, a private limited company in{" "}
              {company.country}. Registration details are reproduced as they appear on official records.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-10">
              <CompanyFacts />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Public verification</p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Company records can be looked up on the{" "}
                  <a
                    href="https://www.mca.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Ministry of Corporate Affairs (MCA) portal{" "}
                    <ExternalLink className="inline h-3.5 w-3.5" aria-hidden />
                  </a>
                  .
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Policies</p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    <Link to="/privacy" className={linkClass}>
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className={linkClass}>
                      Terms of Use
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className={linkClass}>
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
