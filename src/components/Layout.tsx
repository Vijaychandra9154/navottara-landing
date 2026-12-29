import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Mail, Menu, X, ArrowUpRight } from "lucide-react";
import { company, areas } from "../content";
import { Logo } from "./ui";

const nav = [
  { to: "/technology", label: "Technology" },
  { to: "/projects", label: "Projects" },
  { to: "/research", label: "Research" },
  { to: "/updates", label: "Updates" },
  { to: "/about", label: "About" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-black/70 backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" aria-label="Navottara Technologies — home" className="transition-opacity hover:opacity-80">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-white text-black"
                  : "bg-[#0071e3] text-white hover:bg-[#0077ed] shadow-lg shadow-blue-600/25"
              }`
            }
          >
            Contact us
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </NavLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/90 backdrop-blur-2xl lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-base font-medium ${
                    isActive ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] px-4 py-3 text-sm font-semibold text-white"
            >
              Contact us
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-black">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">{company.description}</p>
            <a
              href={`mailto:${company.email}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-[#2997ff]" aria-hidden />
              {company.email}
            </a>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li><Link to="/technology" className="hover:text-white">Research areas</Link></li>
              <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
              <li><Link to="/research" className="hover:text-white">Research</Link></li>
              <li><Link to="/updates" className="hover:text-white">Updates</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/company" className="hover:text-white">Company information</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.2em] text-neutral-500 uppercase">Research areas</p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              {areas.map((a) => (
                <li key={a.id}>
                  <Link to={`/technology#${a.id}`} className="hover:text-white">{a.short}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.08] pt-6 text-xs leading-relaxed text-neutral-500">
          <p>
            Information on this website describes research at its stated stage and may change as work progresses. Nothing on
            this website is an offer of products or services, an offer or solicitation of securities, investment advice, or
            medical advice.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 {company.legalName}. All rights reserved. · CIN {company.cin}
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white">Terms of Use</Link>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="hover:text-white"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <Header />
      <main key={location.pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
