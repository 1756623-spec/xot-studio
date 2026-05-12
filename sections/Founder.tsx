"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Founder section: image placeholder + name, role, and personal
 * mission statement. Parallax on the image for subtle depth.
 */
export function Founder() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="founder"
      ref={ref}
      className="relative overflow-hidden py-28 md:py-36"
    >
      <div className="container-page relative">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          {/* Portrait */}
          <Reveal direction="left" className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 to-black">
              {/* Decorative portrait (pure CSS). Replace with a real image in public/ if available. */}
              <motion.div
                style={{ y }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative h-[90%] w-[90%]">
                  <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_40%_30%,rgba(255,0,79,0.35),transparent_60%)]" />
                  <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_70%_70%,rgba(255,255,255,0.08),transparent_60%)]" />
                  <div className="absolute inset-6 rounded-2xl border border-white/10" />
                  <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-accent/60 to-accent/10 blur-2xl" />
                  <div className="absolute left-1/2 top-[42%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 shadow-[0_0_60px_rgba(255,0,79,0.4)]" />
                  <div className="absolute left-1/2 top-[72%] h-40 w-60 -translate-x-1/2 rounded-t-full bg-white/80" />
                </div>
              </motion.div>

              {/* Grid overlay inside portrait */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px)," +
                    "linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Badge */}
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Founder
              </div>

              {/* Name plate */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <div className="font-display text-2xl font-bold">
                    Ash Senpai
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/60">
                    CEO &amp; Founder
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-accent"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="md:col-span-7 md:pt-8">
            <Reveal>
              <span className="eyebrow">Meet the founder</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Led by <span className="text-accent">Ash Senpai</span>.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-white/80 md:text-xl">
                &ldquo;I started XOT Studio to help ambitious brands stop
                blending in. Our mission is simple: craft design so good it
                earns attention on its own — no gimmicks, no shortcuts, just
                obsession for the work.&rdquo;
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-white/60">
                With 8+ years working across branding, motion, and packaging for
                clients from London to Tokyo, Ash leads a tight-knit team of
                designers, animators, and strategists who care about the
                details that make the difference.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <MagneticButton href="#contact" className="btn-accent">
                  Work with us
                </MagneticButton>
                <MagneticButton href="#portfolio" className="btn-ghost">
                  View portfolio
                </MagneticButton>
              </div>
            </Reveal>

            {/* Signature accents */}
            <div className="mt-14 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              {[
                { k: "8+", v: "Years" },
                { k: "30+", v: "Countries" },
                { k: "100%", v: "Hands-on" },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-display text-3xl font-bold text-accent">
                    {s.k}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.25em] text-white/50">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
