"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";

const SOCIAL = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Fiverr", href: "https://fiverr.com" },
  { label: "Twitter/X", href: "https://x.com" },
];

export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t border-white/10 bg-black pt-28"
    >
      <div className="container-page">
        {/* CTA */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 pb-20 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow">Let&apos;s talk</span>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                Got an idea?{" "}
                <span className="text-accent">We&apos;ll shape it.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base text-white/60">
                Drop us a line and we&apos;ll get back within 24 hours. No
                lengthy forms, no sales calls you didn&apos;t ask for — just a
                real reply.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3">
              <MagneticButton
                href="mailto:hello@xotstudio.com"
                className="btn-accent"
              >
                hello@xotstudio.com
              </MagneticButton>
              <span className="text-xs uppercase tracking-[0.25em] text-white/40">
                Mon – Fri · 9:00 – 19:00 GMT
              </span>
            </div>
          </div>
        </Reveal>

        {/* Info grid */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/10 py-14 md:grid-cols-4">
          <div>
            <div className="eyebrow">Studio</div>
            <p className="mt-4 text-sm text-white/70">
              London, United Kingdom
              <br />
              Working worldwide
            </p>
          </div>
          <div>
            <div className="eyebrow">Contact</div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <a
                  href="mailto:hello@xotstudio.com"
                  className="transition-colors hover:text-accent"
                >
                  hello@xotstudio.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:projects@xotstudio.com"
                  className="transition-colors hover:text-accent"
                >
                  projects@xotstudio.com
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="eyebrow">Social</div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
                    data-cursor="hover"
                  >
                    {s.label}
                    <span className="inline-block translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow">Explore</div>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>
                <a href="#portfolio" className="hover:text-accent">
                  Work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent">
                  Services
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-accent">
                  Process
                </a>
              </li>
              <li>
                <a href="#founder" className="hover:text-accent">
                  About
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <motion.div
        style={{ y, opacity }}
        className="relative mt-10 overflow-hidden"
      >
        <div
          className="pointer-events-none select-none whitespace-nowrap px-4 text-center font-display font-bold leading-[0.85] tracking-[-0.04em]"
          style={{ fontSize: "clamp(5rem, 24vw, 25rem)" }}
        >
          <span className="text-white">XOT</span>
          <span className="text-accent">STUDIO</span>
        </div>
      </motion.div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-3 py-6 text-xs uppercase tracking-[0.22em] text-white/40 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} XOT Studio — All rights reserved</span>
          <span className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Crafted in London · Shipped worldwide
          </span>
        </div>
      </div>
    </footer>
  );
}
