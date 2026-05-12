"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal } from "@/components/Reveal";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  caption: string;
};

const STATS: Stat[] = [
  {
    value: 350,
    suffix: "+",
    label: "Clients Worldwide",
    caption: "Startups, brands & creators across 30+ countries.",
  },
  {
    value: 5,
    suffix: "x",
    label: "Growth of Brand",
    caption: "Average lift for clients within their first year.",
  },
  {
    value: 16,
    suffix: "+",
    label: "Awards Won",
    caption: "International design & motion recognition.",
  },
  {
    value: 97,
    suffix: "%",
    label: "Success Rate",
    caption: "Projects shipped on-time, on-brief, on-brand.",
  },
];

/** Simple count-up driven by requestAnimationFrame. */
function useCountUp(target: number, active: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setN(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return n;
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="relative overflow-hidden py-28 md:py-36" ref={ref}>
      <div className="section-label-bg">NUMBERS</div>

      <div className="container-page relative">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow">Fun facts</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              A few numbers we&apos;re{" "}
              <span className="text-accent">proud</span> of.
            </h2>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          {STATS.map((s, i) => (
            <StatCell key={s.label} stat={s} active={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCell({
  stat,
  active,
  index,
}: {
  stat: Stat;
  active: boolean;
  index: number;
}) {
  const n = useCountUp(stat.value, active, 1400 + index * 200);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative px-6 py-10 md:px-8 md:py-12"
    >
      <div className="flex items-baseline gap-1">
        <span className="font-display text-6xl font-bold tracking-tight text-white md:text-7xl">
          {n}
        </span>
        <span className="font-display text-4xl font-bold text-accent md:text-5xl">
          {stat.suffix}
        </span>
      </div>
      <div className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
        {stat.label}
      </div>
      <p className="mt-2 text-sm text-white/55">{stat.caption}</p>

      {/* Hover sheen */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent" />
      </div>
    </motion.div>
  );
}
