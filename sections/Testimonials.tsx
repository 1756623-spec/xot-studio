"use client";

import { motion } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  initials: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "XOT Studio completely transformed our brand. The motion pieces alone drove a 3× lift in social engagement. Fast, sharp, and obsessed with craft.",
    name: "Marcus Chen",
    title: "Founder, Nova Wear",
    initials: "MC",
  },
  {
    quote:
      "Working with Ash and the team felt like hiring an in-house creative director. They understood our story better than we did.",
    name: "Priya Kapoor",
    title: "CMO, Foodpanda",
    initials: "PK",
  },
  {
    quote:
      "Every single deliverable was on-brand, on-time, and genuinely original. The kind of agency you keep on speed dial.",
    name: "Leo Martinez",
    title: "Creative Director, UFC",
    initials: "LM",
  },
  {
    quote:
      "From strategy to execution, XOT felt like an extension of our team. Our rebrand hit a new audience we'd been trying to reach for years.",
    name: "Hana Okafor",
    title: "Founder, Hunset Honey",
    initials: "HO",
  },
  {
    quote:
      "The jersey designs were next-level. Our players asked for prints. That's never happened before.",
    name: "Diego Álvarez",
    title: "Head of Merch, FC North",
    initials: "DA",
  },
  {
    quote:
      "Thumbnails that actually get clicked. CTR doubled within the first month after the redesign.",
    name: "Sam Whitaker",
    title: "YouTube Creator, 2.4M subs",
    initials: "SW",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-28 md:py-36"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Testimonials</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Words from the people we&apos;ve{" "}
                <span className="text-accent">shipped</span> with.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              Real quotes from real clients — founders, marketers, and creators
              who bet on XOT to tell their story.
            </p>
          </div>
        </Reveal>

        <RevealStagger
          stagger={0.1}
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <RevealItem key={t.name}>
              <TestimonialCard t={t} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <motion.article
      whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ transformPerspective: 900 }}
      className="card-surface group relative h-full p-7 transition-colors duration-300 hover:border-accent/40"
      data-cursor="hover"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 30% 0%, rgba(255,0,79,0.12), transparent 60%)",
        }}
      />

      {/* Quote glyph */}
      <svg
        aria-hidden
        className="h-10 w-10 text-accent/80"
        viewBox="0 0 48 48"
        fill="currentColor"
      >
        <path d="M14 10c-4 2-8 7-8 14v14h14V24h-8c0-4 2-7 6-9l-4-5zm22 0c-4 2-8 7-8 14v14h14V24h-8c0-4 2-7 6-9l-4-5z" />
      </svg>

      <p className="relative mt-6 text-base leading-relaxed text-white/85">
        &ldquo;{t.quote}&rdquo;
      </p>

      <div className="relative mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/40 text-xs font-semibold">
          {t.initials}
        </div>
        <div>
          <div className="text-sm font-semibold">{t.name}</div>
          <div className="text-xs text-white/50">{t.title}</div>
        </div>
      </div>
    </motion.article>
  );
}
