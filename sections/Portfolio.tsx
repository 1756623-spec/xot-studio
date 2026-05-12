"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";

type Project = {
  title: string;
  category: string;
  year: string;
  cover: string; // css gradient background
  accent: string; // ring / tag color
  size: "sm" | "md" | "lg";
};

const PROJECTS: Project[] = [
  {
    title: "Foodpanda",
    category: "Campaign · Motion",
    year: "2024",
    cover:
      "linear-gradient(135deg, #FF2A7F 0%, #FF004F 60%, #1a0010 100%)",
    accent: "#FF004F",
    size: "lg",
  },
  {
    title: "Thumbnail Designs",
    category: "YouTube · Visual",
    year: "2024",
    cover:
      "linear-gradient(135deg, #0ea5e9 0%, #111 60%, #000 100%)",
    accent: "#0ea5e9",
    size: "md",
  },
  {
    title: "Zarik Clothing",
    category: "Branding · Packaging",
    year: "2023",
    cover:
      "linear-gradient(135deg, #facc15 0%, #7a3b00 60%, #1a0a00 100%)",
    accent: "#facc15",
    size: "md",
  },
  {
    title: "UFC Design Showcase",
    category: "Sports · Print",
    year: "2023",
    cover:
      "linear-gradient(135deg, #FF004F 0%, #000 60%, #000 100%)",
    accent: "#FF004F",
    size: "md",
  },
  {
    title: "Hunset Honey",
    category: "Packaging · Brand",
    year: "2022",
    cover:
      "linear-gradient(135deg, #f59e0b 0%, #4a1d00 60%, #1a0a00 100%)",
    accent: "#f59e0b",
    size: "md",
  },
  {
    title: "Jersey Designs",
    category: "Apparel · Merch",
    year: "2024",
    cover:
      "linear-gradient(135deg, #22d3ee 0%, #0b2f3a 60%, #000 100%)",
    accent: "#22d3ee",
    size: "lg",
  },
];

const sizeClasses: Record<Project["size"], string> = {
  sm: "md:col-span-4",
  md: "md:col-span-6",
  lg: "md:col-span-8",
};

export function Portfolio() {
  return (
    <section id="portfolio" className="relative overflow-hidden py-28 md:py-36">
      <div className="section-label-bg">WORK</div>

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Selected work</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Projects we&apos;re <span className="text-accent">obsessed</span>{" "}
                with.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              A small slice of recent launches. Hover to peek — click to see the
              full case.
            </p>
          </div>
        </Reveal>

        <RevealStagger
          stagger={0.08}
          className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-12"
        >
          {PROJECTS.map((p) => (
            <RevealItem key={p.title} className={clsx(sizeClasses[p.size])}>
              <PortfolioCard p={p} />
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-16 flex justify-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-accent"
            data-cursor="hover"
          >
            See the full portfolio
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function PortfolioCard({ p }: { p: Project }) {
  return (
    <motion.a
      href="#"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10"
      style={{ background: p.cover }}
      data-cursor="hover"
    >
      {/* Abstract decorative layer */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.25), transparent 55%)," +
            "radial-gradient(ellipse at 80% 80%, rgba(0,0,0,0.6), transparent 55%)",
        }}
      />

      {/* Grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Title treatment */}
      <div className="absolute inset-0 flex items-end p-6 md:p-8">
        <div className="relative z-10 w-full">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight md:text-4xl">
                {p.title}
              </h3>
              <div className="mt-2 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/70">
                <span>{p.category}</span>
                <span className="h-1 w-1 rounded-full bg-white/50" />
                <span>{p.year}</span>
              </div>
            </div>
            <motion.span
              initial={{ opacity: 0.3, scale: 0.9 }}
              whileHover={{ opacity: 1, scale: 1 }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:bg-accent group-hover:text-white"
              aria-hidden
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 17L17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </div>
        </div>
      </div>

      {/* Hover overlay with CTA */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
        <span
          className="rounded-full border-2 px-6 py-3 font-display text-sm font-bold uppercase tracking-widest"
          style={{ borderColor: p.accent, color: p.accent }}
        >
          View case
        </span>
      </div>
    </motion.a>
  );
}
