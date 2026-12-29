import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  AudioLines,
  BrainCircuit,
  Glasses,
  Leaf,
  Usb,
  type LucideIcon,
  ArrowRight,
} from "lucide-react";
import type { AreaId, AreaStatus } from "../content";

/* ---------------- Logo (own Navottara mark) ---------------- */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
      <path d="M9 23V9l14 14V9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="23" cy="9" r="2.6" fill="#2997ff" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-tight">Navottara</span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.22em] text-neutral-400 uppercase">Technologies</span>
      </span>
    </span>
  );
}

/* ---------------- Scroll reveal ---------------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* ---------------- Area icons ---------------- */
const areaIcons: Record<AreaId, LucideIcon> = {
  audio: AudioLines,
  ai: BrainCircuit,
  xr: Glasses,
  sustainable: Leaf,
};

export function AreaIcon({ id, className = "h-5 w-5" }: { id: AreaId; className?: string }) {
  const Icon = areaIcons[id];
  return <Icon className={className} strokeWidth={1.7} aria-hidden />;
}

/* ---------------- Badges ---------------- */
export function StatusPill({ status }: { status: AreaStatus }) {
  const active = status !== "Exploring";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        active
          ? "border-[#2997ff]/30 bg-[#0071e3]/15 text-[#7cc0ff]"
          : "border-white/10 bg-white/[0.04] text-neutral-400"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-[#2997ff]" : "bg-neutral-500"}`} />
      {status}
    </span>
  );
}

export function StageBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2997ff]/30 bg-[#0071e3]/15 px-2.5 py-1 text-[11px] font-semibold text-[#7cc0ff]">
      <Usb className="h-3 w-3" aria-hidden />
      Stage: {label}
    </span>
  );
}

/* ---------------- Buttons ---------------- */
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2997ff]";

export function ButtonLink({
  to,
  children,
  variant = "primary",
  href,
  className = "",
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-[#0071e3] text-white hover:bg-[#0077ed] shadow-lg shadow-blue-600/25"
      : variant === "secondary"
        ? "border border-white/20 bg-white/[0.04] text-white hover:bg-white/10 hover:border-white/30"
        : "text-[#2997ff] hover:text-white";
  const cls = `${btnBase} ${styles} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} className={cls}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-[#2997ff] uppercase">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-neutral-400 sm:text-lg">{lead}</p>}
    </div>
  );
}

/* ---------------- Page hero (inner pages) ---------------- */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#0071e3]/20 blur-[120px]" />
        <div className="bg-grid absolute inset-0 opacity-60" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-4 text-[11px] font-bold tracking-[0.22em] text-[#2997ff] uppercase">{eyebrow}</p>
          <h1 className="max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {lead && <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">{lead}</p>}
          {children && <div className="mt-7">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Per-route document title ---------------- */
export function useMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", description);
    }
  }, [title, description]);
}
