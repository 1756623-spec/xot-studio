"use client";

import { Reveal } from "@/components/Reveal";

const CLIENTS = [
  "FOODPANDA",
  "ZARIK",
  "UFC",
  "HUNSET",
  "NIKE",
  "SPOTIFY",
  "APPLE",
  "SONY",
  "AMAZON",
  "ADIDAS",
];

/**
 * Infinite horizontal scrolling client marquee. The track is duplicated and
 * animated via Tailwind's marquee-x keyframes for a seamless loop.
 */
export function Clients() {
  return (
    <section className="relative border-y border-white/5 bg-black/40 py-14">
      <div className="container-page mb-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Trusted by</span>
              <h2 className="mt-2 text-xl font-semibold uppercase tracking-wider md:text-2xl">
                350+ Clients Worldwide
              </h2>
            </div>
            <p className="max-w-xs text-sm text-white/50">
              From fast-growing startups to global brands — we design for teams
              that want to stand out.
            </p>
          </div>
        </Reveal>
      </div>

      <div
        className="group relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div className="flex w-max animate-marquee-x items-center gap-16 py-2 group-hover:[animation-play-state:paused]">
          {[...CLIENTS, ...CLIENTS].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center gap-4 whitespace-nowrap"
            >
              <span className="font-display text-3xl font-bold tracking-tight text-white/40 transition-colors duration-300 hover:text-white md:text-5xl">
                {name}
              </span>
              <span className="h-2 w-2 rounded-full bg-accent/70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
