"use client";

import { motion } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";

type Milestone = {
  year: string;
  title: string;
  description: string;
};

const MILESTONES: Milestone[] = [
  {
    year: "2018",
    title: "Studio founded in London",
    description:
      "XOT begins as a two-person design collective obsessed with brand identity.",
  },
  {
    year: "2020",
    title: "First international client",
    description:
      "Crossed borders with launches across Europe, the US, and South Asia.",
  },
  {
    year: "2022",
    title: "Awwwards + Behance features",
    description:
      "Recognized across major design platforms for motion and brand work.",
  },
  {
    year: "2023",
    title: "100+ brands shipped",
    description:
      "Hit triple digits on brand launches — with a 95%+ retention rate.",
  },
  {
    year: "2024",
    title: "Motion & packaging studio",
    description:
      "Expanded into full-service motion design and physical packaging.",
  },
  {
    year: "2026",
    title: "Team of 12, clients in 30+ countries",
    description:
      "A tight-knit team, global reach, and a backlog of ambitious work.",
  },
];

export function Milestones() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Milestones</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                A quick look at the{" "}
                <span className="text-accent">journey</span>.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              From a tiny studio in London to a global creative partner — key
              moments on the way.
            </p>
          </div>
        </Reveal>

        <RevealStagger stagger={0.08} className="mt-20">
          <ol className="relative border-l border-white/10 pl-8 md:pl-14">
            {MILESTONES.map((m, i) => (
              <RevealItem key={m.year}>
                <motion.li
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative pb-10 last:pb-0"
                >
                  {/* Dot */}
                  <span className="absolute -left-[37px] top-2 flex h-4 w-4 items-center justify-center md:-left-[59px]">
                    <span className="absolute inset-0 rounded-full bg-accent/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="relative h-2 w-2 rounded-full bg-accent transition-all duration-300 group-hover:scale-150" />
                  </span>

                  <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-6">
                    <span className="font-display text-3xl font-bold text-accent md:w-28 md:shrink-0 md:text-4xl">
                      {m.year}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
                        {m.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
                        {m.description}
                      </p>
                    </div>
                    {i === MILESTONES.length - 1 && (
                      <span className="ml-auto hidden items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[10px] uppercase tracking-widest text-accent md:inline-flex">
                        You are here
                      </span>
                    )}
                  </div>
                </motion.li>
              </RevealItem>
            ))}
          </ol>
        </RevealStagger>
      </div>
    </section>
  );
}
