"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "@/components/MagneticButton";

/**
 * Hero with massive XOT (white) / STUDIO (accent) type, subtle parallax,
 * staggered text reveal, pill status, and corner info (location + tagline).
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const lineVariants = {
    hidden: { y: "110%" },
    visible: (i: number) => ({
      y: "0%",
      transition: {
        delay: 0.15 + i * 0.1,
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-24"
    >
      {/* Parallax backdrop glow */}
      <motion.div
        style={{ y: yBg }}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </motion.div>

      <motion.div
        style={{ opacity, scale }}
        className="container-page relative z-10 w-full"
      >
        {/* Top row: eyebrow + location */}
        <div className="flex items-start justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="eyebrow">Available for new projects</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden text-right text-xs uppercase tracking-[0.25em] text-white/50 sm:block"
          >
            <div>United Kingdom</div>
            <div>London · Worldwide</div>
          </motion.div>
        </div>

        {/* Big text */}
        <div className="mt-16 md:mt-24">
          <h1 className="font-display text-[22vw] font-bold leading-[0.85] tracking-[-0.04em] sm:text-[18vw] md:text-[16vw] lg:text-[15vw]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                custom={0}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
              >
                XOT
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-accent"
                custom={1}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
                style={{
                  textShadow: "0 0 80px rgba(255,0,79,0.35)",
                }}
              >
                STUDIO
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Bottom row: CTA, tagline */}
        <div className="mt-14 flex flex-col items-start justify-between gap-8 md:mt-20 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col gap-5"
          >
            <MagneticButton href="#contact" className="btn-accent">
              Contact Now
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/50">
              <span className="h-px w-8 bg-white/30" />
              Scroll to explore
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="max-w-sm text-right md:text-right"
          >
            <div className="text-xs uppercase tracking-[0.25em] text-white/50">
              Creative Agency
            </div>
            <div className="mt-1 text-xs uppercase tracking-[0.25em] text-accent">
              + Design Studio
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              We craft bold brand identities, motion stories, and scroll-stopping
              visuals for ambitious brands worldwide.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
