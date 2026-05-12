"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

type Service = {
  title: string;
  description: string;
  tags: string[];
};

const SERVICES: Service[] = [
  {
    title: "Brand Strategy",
    description:
      "Positioning, voice, and identity systems that make ambitious brands unforgettable.",
    tags: ["Positioning", "Naming", "Identity"],
  },
  {
    title: "Motion Design",
    description:
      "Scroll-stopping motion pieces for ads, launches, and social — crafted frame by frame.",
    tags: ["Ads", "Explainers", "Reels"],
  },
  {
    title: "Logo Design",
    description:
      "Marks that look sharp at 16px and legendary on a billboard. Built to last.",
    tags: ["Marks", "Wordmarks", "Systems"],
  },
  {
    title: "Social Media & Poster Design",
    description:
      "Campaign systems and key visuals that scale across every platform and format.",
    tags: ["Campaigns", "Posters", "Templates"],
  },
  {
    title: "Thumbnail Design",
    description:
      "High-CTR thumbnails designed to win the scroll and multiply your watch time.",
    tags: ["YouTube", "A/B-tested", "Bold"],
  },
  {
    title: "Packaging Design",
    description:
      "Shelf-ready packaging with storytelling built in — from first glance to unbox.",
    tags: ["Structural", "Print-ready", "Shelf-appeal"],
  },
  {
    title: "Jersey Design",
    description:
      "Team kits and merch drops with swagger. Loved by players, printed by fans.",
    tags: ["Teams", "Merch", "Capsules"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-28 md:py-40">
      {/* Massive faded background word */}
      <div className="section-label-bg">SERVICES</div>

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">What we do</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Services built around{" "}
                <span className="text-accent">craft</span>.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              A focused range of design disciplines — we go deep so your brand
              shows up polished across every surface.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((s, i) => (
            <ServiceRow key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <Reveal direction="up" delay={index * 0.03}>
      <motion.div
        whileHover="hover"
        initial="rest"
        animate="rest"
        className="group relative flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:gap-10 md:py-12"
        data-cursor="hover"
      >
        {/* Number */}
        <div className="flex w-20 shrink-0 items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/40">
          <span>0{index + 1}</span>
        </div>

        {/* Title */}
        <motion.h3
          variants={{
            rest: { x: 0, color: "rgba(255,255,255,1)" },
            hover: { x: 10, color: "#FF004F" },
          }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="flex-1 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl"
        >
          {service.title}
        </motion.h3>

        {/* Description */}
        <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-right">
          {service.description}
          <span className="mt-3 flex flex-wrap gap-2 md:justify-end">
            {service.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-widest text-white/60 transition-colors group-hover:border-accent/40 group-hover:text-accent"
              >
                {t}
              </span>
            ))}
          </span>
        </p>

        {/* Arrow */}
        <motion.span
          variants={{
            rest: { x: 0, opacity: 0.3 },
            hover: { x: 10, opacity: 1 },
          }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="shrink-0 text-accent"
          aria-hidden
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
      </motion.div>
    </Reveal>
  );
}
