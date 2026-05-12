"use client";

import { motion } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";

type Step = {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  points: string[];
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Kickoff",
    description:
      "We align on goals, audience, and brand voice. Research, references, and a clear creative direction before a pixel is drawn.",
    points: ["Discovery call", "Moodboards", "Strategy doc"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.48L12 14.77 7.06 17.38 8 11.9 4 8l5.61-1.16L12 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Execution",
    description:
      "Design, motion, and iteration in tight feedback loops. You get weekly checkpoints and always know where things stand.",
    points: ["Design sprints", "Weekly reviews", "Motion & polish"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M4 4h16v4H4zM4 12h10v4H4zM4 18h16v2H4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Handoff",
    description:
      "Production-ready files, brand guidelines, and a rollout plan. We stay on-call so your launch hits like it should.",
    points: ["Final assets", "Brand guidelines", "Launch support"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="M5 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function HowWeWork() {
  return (
    <section id="process" className="relative overflow-hidden py-28 md:py-36">
      {/* Faded background word */}
      <div className="section-label-bg">PROCESS</div>

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">How we work</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                A tight three-step{" "}
                <span className="text-accent">process</span>.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-white/60">
              No mystery, no fluff. A clear path from kickoff to launch so you
              always know what&apos;s next.
            </p>
          </div>
        </Reveal>

        <RevealStagger
          stagger={0.12}
          className="relative mt-20 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {STEPS.map((step, idx) => (
            <RevealItem key={step.num}>
              <StepCard step={step} last={idx === STEPS.length - 1} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function StepCard({ step, last }: { step: Step; last: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      className="card-surface group relative h-full p-8 transition-colors hover:border-accent/40"
      data-cursor="hover"
    >
      {/* Accent corner */}
      <span className="absolute right-0 top-0 h-10 w-10 border-b border-l border-accent/30 transition-colors duration-300 group-hover:border-accent" />
      <span className="absolute left-0 bottom-0 h-10 w-10 border-t border-r border-white/10 transition-colors duration-300 group-hover:border-accent/60" />

      <div className="flex items-start justify-between">
        <span className="font-display text-5xl font-bold text-white/10 transition-colors duration-500 group-hover:text-accent/80">
          {step.num}
        </span>
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white/80 transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
          {step.icon}
        </div>
      </div>

      <h3 className="mt-10 font-display text-3xl font-bold uppercase tracking-tight">
        {step.title}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-white/65">
        {step.description}
      </p>

      <ul className="mt-6 flex flex-col gap-2">
        {step.points.map((p) => (
          <li
            key={p}
            className="flex items-center gap-3 text-sm text-white/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {p}
          </li>
        ))}
      </ul>

      {!last && (
        <div className="absolute right-[-18px] top-1/2 hidden h-px w-9 -translate-y-1/2 bg-gradient-to-r from-accent to-transparent md:block" />
      )}
    </motion.div>
  );
}
