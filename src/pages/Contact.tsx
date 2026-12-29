import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { company, enquiryTypes } from "../content";
import { ButtonLink, PageHero, Reveal, useMeta } from "../components/ui";

export default function Contact() {
  useMeta(
    "Contact — Navottara Technologies",
    "Contact Navottara Technologies about research collaboration, grant and incubation programmes, investment and industry partnerships.",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        lead="Navottara is open to research collaboration, incubation, funding and technical partnerships. Enquiries are welcome by email."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0071e3]/20 via-[#0a0f1c] to-black p-8">
                <div aria-hidden className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#0071e3]/30 blur-3xl" />
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#7cc0ff] uppercase">Contact details</p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Official company email</h2>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-4 inline-flex items-center gap-2 text-lg font-semibold break-all text-white hover:text-[#2997ff]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#2997ff]" aria-hidden />
                  {company.email}
                </a>
                <div className="mt-7">
                  <ButtonLink href={`mailto:${company.email}`}>Email {company.shortName}</ButtonLink>
                </div>
                <p className="mt-6 text-xs leading-relaxed text-neutral-500">
                  Only the company's official email is published here. This website has no contact form and does not
                  collect personal information through forms.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight">Who should get in touch</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {enquiryTypes.map((e) => (
                  <li key={e.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <h3 className="text-sm font-bold text-white">{e.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{e.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-neutral-500">
                Company identity can be verified on the Company information page (CIN, Udyam registration and
                registered office).{" "}
                <Link to="/company" className="font-semibold text-[#2997ff] hover:text-white">
                  Company information →
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
