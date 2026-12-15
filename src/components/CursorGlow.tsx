"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

interface CursorGlowProps {
  darkTheme?: boolean;
}

export function CursorGlow({ darkTheme = false }: CursorGlowProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    const handleLeave = () => setPos(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, [prefersReducedMotion]);

  if (!pos || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden transition-opacity duration-500"
    >
      <div
        style={{
          transform: `translate3d(${pos.x - 160}px, ${pos.y - 160}px, 0)`,
          background: darkTheme
            ? "radial-gradient(circle, rgba(229,184,75,0.14) 0%, rgba(229,184,75,0) 70%)"
            : "radial-gradient(circle, rgba(244,156,184,0.22) 0%, rgba(215,185,240,0.12) 40%, rgba(255,253,247,0) 72%)",
        }}
        className="h-80 w-80 rounded-full will-change-transform"
      />
    </div>
  );
}
