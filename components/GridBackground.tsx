"use client";

/**
 * Global fixed grid overlay used across the whole site.
 * Sits behind the main content (z-0) and above the solid black body.
 * Includes a soft radial accent glow that follows the center viewport.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base grid */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 95%)",
        }}
      />

      {/* Accent radial glow (top) */}
      <div
        className="absolute -top-40 left-1/2 h-[600px] w-[1100px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,0,79,0.18), transparent 70%)",
        }}
      />

      {/* Bottom subtle glow */}
      <div
        className="absolute bottom-[-200px] right-[-100px] h-[500px] w-[700px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,0,79,0.08), transparent 70%)",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,#000_100%)]" />
    </div>
  );
}
