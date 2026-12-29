import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { company } from "../content";
import { PageHero, Reveal, useMeta } from "../components/ui";

function LegalBody({ updated, children }: { updated: string; children: ReactNode }) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="space-y-10 rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-10 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-white [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-neutral-300 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:text-sm [&_ul]:text-neutral-300 [&_a]:font-semibold [&_a]:text-[#2997ff] [&_a:hover]:text-white">
            <p className="mt-0! text-xs text-neutral-500">Last updated: {updated}</p>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function PrivacyPage() {
  useMeta("Privacy Policy — Navottara Technologies", "How the Navottara Technologies website handles information.");
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <LegalBody updated="29 December 2026">
        <section>
          <h2>Who we are</h2>
          <p>
            This website is operated by {company.legalName} (“{company.shortName}”, “we”, “us”), a company incorporated
            in India (CIN {company.cin}).
          </p>
        </section>
        <section>
          <h2>Information we collect through this website</h2>
          <p>This website is informational. It does not:</p>
          <ul>
            <li>ask you to create an account or log in;</li>
            <li>include contact forms or collect personal information through forms;</li>
            <li>set cookies or use analytics, advertising or tracking scripts.</li>
          </ul>
          <p>
            Fonts and other assets are served from this website's own origin rather than from third-party services.
          </p>
        </section>
        <section>
          <h2>Hosting and server logs</h2>
          <p>
            This website is a static site hosted on GitHub Pages. Like most hosting providers, GitHub may automatically
            record technical information such as IP address, browser type and the pages requested, for security and
            operational purposes. This information is not used by us to identify individual visitors.
          </p>
        </section>
        <section>
          <h2>If you contact us</h2>
          <p>
            If you email us, we will use the information you provide only to respond to your enquiry and for related
            correspondence. We do not sell personal information.
          </p>
        </section>
        <section>
          <h2>External links</h2>
          <p>
            This website links to external sites (for example, government registries). Their privacy practices are
            governed by their own policies.
          </p>
        </section>
        <section>
          <h2>Changes and contact</h2>
          <p>
            We will update this page if the way the website handles information changes. Questions about this policy
            can be sent using the details on our{" "}
            <Link to="/contact">contact page</Link>.
          </p>
        </section>
      </LegalBody>
    </>
  );
}

export function TermsPage() {
  useMeta("Terms of Use — Navottara Technologies", "Terms of use for the Navottara Technologies website.");
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" />
      <LegalBody updated="29 December 2026">
        <section>
          <h2>About these terms</h2>
          <p>
            These terms apply to your use of this website, operated by {company.legalName}. By using the website you
            agree to them.
          </p>
        </section>
        <section>
          <h2>Information on this website</h2>
          <p>
            Content on this website is provided for general information about {company.shortName} and its work.
            Descriptions of research, prototypes and projects reflect their stated stage and may change as work
            progresses. Nothing on this website is an offer of products or services, an offer or solicitation of
            securities, investment advice, or medical advice. Openness to funding or incubation expresses interest only;
            any arrangement would be made separately and in writing.
          </p>
        </section>
        <section>
          <h2>Intellectual property</h2>
          <p>
            Unless stated otherwise, the content, design, text and graphics on this website are owned by{" "}
            {company.legalName}. You may view and share links to pages, but may not reproduce substantial parts of the
            website without permission.
          </p>
        </section>
        <section>
          <h2>External links</h2>
          <p>Links to external websites are provided for convenience. We are not responsible for their content.</p>
        </section>
        <section>
          <h2>Liability</h2>
          <p>
            The website is provided “as is”. To the extent permitted by law, {company.legalName} is not liable for any
            loss arising from the use of, or reliance on, information on this website.
          </p>
        </section>
        <section>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of India.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent using the details on our <Link to="/contact">contact page</Link>.
          </p>
        </section>
      </LegalBody>
    </>
  );
}
