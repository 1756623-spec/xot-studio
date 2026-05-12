"use client";

import { useRef, type ReactNode, type ComponentPropsWithoutRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import clsx from "clsx";

type MagneticButtonProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
  href?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "ref" | "style">;

/**
 * A button/link that subtly "pulls" toward the cursor while hovered.
 * Works with both <button> and <a> (when `href` is provided).
 */
export function MagneticButton({
  children,
  strength = 0.35,
  className,
  href,
  ...rest
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={clsx("inline-block", className)}
    >
      {children}
    </motion.span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
      data-cursor="hover"
    >
      {href ? (
        <a href={href} {...(rest as ComponentPropsWithoutRef<"a">)}>
          {inner}
        </a>
      ) : (
        <button type="button" {...rest}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
