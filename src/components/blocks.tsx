import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { company } from "../content";
import { ButtonLink, Reveal } from "./ui";

export function CtaBand({
  title = "Open to research, incubation and funding partners",
  text = "Navottara is an early-stage company. It is open to research collaboration, incubation support, grant or investment funding, and technical partnerships for its R&D work.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0071e3]/25 via-[#0a0f1c] to-black p-8 text-center sm:p-14">
            <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#0071e3]/30 blur-[100px]" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-300">{text}</p>
              <p className="mt-3 text-sm text-neutral-400">
                No grants, incubation places, investment or partnerships are claimed on this website.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink to="/contact">Contact the company</ButtonLink>
                <ButtonLink to="/company" variant="secondary">
                  Company information
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const facts: Array<{ k: string; v: string; note?: string; href?: string }> = [
  { k: "Legal name", v: company.legalName },
  { k: "Company type", v: "Private limited company, limited by shares" },
  { k: "Country", v: company.country },
  { k: "Corporate Identification Number (CIN)", v: company.cin },
  { k: "Incorporation date", v: company.incorporationDate },
  { k: "Registered office", v: company.registeredOffice },
  {
    k: "Udyam (MSME) registration",
    v: `${company.udyam.number} · ${company.udyam.category} · registered ${company.udyam.registrationDate}`,
  },
  {
    k: "Registered activities (NIC 2008)",
    v: company.registeredActivities.join("\n"),
    note: "These describe registered activity classes, not current products or services.",
  },
  { k: "Official email", v: company.email, href: `mailto:${company.email}` },
];

export function CompanyFacts() {
  return (
    <dl className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06]">
      {facts.map((f) => (
        <div key={f.k} className="grid gap-1 bg-[#070708] px-6 py-5 sm:grid-cols-12 sm:gap-6">
          <dt className="text-[11px] font-bold tracking-[0.16em] text-neutral-500 uppercase sm:col-span-4 sm:pt-0.5">
            {f.k}
          </dt>
          <dd className="text-sm leading-relaxed text-neutral-100 sm:col-span-8">
            {f.href ? (
              <a href={f.href} className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#2997ff]">
                <Mail className="h-4 w-4 text-[#2997ff]" aria-hidden />
                {f.v}
              </a>
            ) : (
              <span className="whitespace-pre-line">{f.v}</span>
            )}
            {f.note && <span className="mt-2 block text-xs text-neutral-500">{f.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition hover:text-white">
      ← {label}
    </Link>
  );
}
