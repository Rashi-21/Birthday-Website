"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface CandleProps {
  lit: boolean;
  blowing: boolean;
  colorVariant?: "blush" | "lavender" | "gold";
  onTap?: () => void;
  delay?: number;
}

const CANDLE_STRIPES = {
  blush: { body: "#F8C7D6", stripe: "#E48AA5" },
  lavender: { body: "#DFCFF6", stripe: "#B69AE0" },
  gold: { body: "#FBE8B2", stripe: "#E4BC66" },
};

export function Candle({
  lit,
  blowing,
  colorVariant = "blush",
  onTap,
  delay = 0,
}: CandleProps) {
  const prefersReducedMotion = useReducedMotion();
  const palette = CANDLE_STRIPES[colorVariant];

  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={lit ? "Tap to blow out candle" : "Extinguished candle"}
      className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy disabled:cursor-default"
      disabled={!lit}
    >
      {/* Flame + Smoke Stage */}
      <div className="relative flex h-11 w-8 items-end justify-center">
        {/* Warm Glow */}
        {lit && (
          <motion.div
            aria-hidden="true"
            animate={
              blowing
                ? { scale: [1, 1.3, 0.2], opacity: [0.85, 0.4, 0] }
                : { scale: [0.95, 1.15, 0.95], opacity: [0.55, 0.85, 0.55] }
            }
            transition={{
              duration: blowing ? 0.5 : 2.1,
              repeat: blowing ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-1 h-9 w-9 rounded-full bg-[#FFD97D]/70 blur-md"
          />
        )}

        {/* Animated Flame */}
        {lit && (
          <motion.svg
            viewBox="0 0 28 40"
            className={`relative z-10 h-8 w-6 ${
              !blowing && !prefersReducedMotion ? "animate-flame" : ""
            }`}
            animate={
              blowing
                ? {
                    rotate: [0, 34, 48],
                    scaleX: [1, 1.35, 0.2],
                    scaleY: [1, 0.55, 0],
                    opacity: [1, 0.7, 0],
                  }
                : { rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }
            }
            transition={{
              duration: blowing ? 0.48 : 0.3,
              delay: blowing ? delay * 0.08 : 0,
              ease: "easeOut",
            }}
          >
            <defs>
              <radialGradient id={`flameGrad-${colorVariant}`} cx="50%" cy="68%" r="55%">
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="45%" stopColor="#FFE169" />
                <stop offset="100%" stopColor="#F58549" />
              </radialGradient>
            </defs>
            <path
              d="M14 2C14 2 24 15 24 24.5C24 31 19.5 36 14 36C8.5 36 4 31 4 24.5C4 15 14 2 14 2Z"
              fill={`url(#flameGrad-${colorVariant})`}
            />
            <path
              d="M14 14C14 14 18.5 21 18.5 26C18.5 29.2 16.5 31.5 14 31.5C11.5 31.5 9.5 29.2 9.5 26C9.5 21 14 14 14 14Z"
              fill="#FFFDF5"
              fillOpacity={0.88}
            />
          </motion.svg>
        )}

        {/* Rising Smoke Wisps After Blown Out */}
        {!lit && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
          >
            {[0, 1, 2].map((puff) => (
              <motion.span
                key={puff}
                initial={{ y: 0, x: 0, scale: 0.4, opacity: 0.7 }}
                animate={{
                  y: -44 - puff * 12,
                  x: [0, puff % 2 === 0 ? 8 : -8, puff % 2 === 0 ? -4 : 6],
                  scale: [0.4, 1.35, 1.8],
                  opacity: [0.75, 0.4, 0],
                }}
                transition={{
                  duration: 1.8,
                  delay: puff * 0.22 + delay * 0.06,
                  ease: "easeOut",
                }}
                className="absolute -left-1.5 h-3 w-3 rounded-full bg-slate-300/80 blur-[2px]"
              />
            ))}
          </div>
        )}
      </div>

      {/* Wick */}
      <div className="h-2 w-[2px] rounded-full bg-burgundy-dark/80" />

      {/* Candle Wax Body */}
      <div
        style={{ backgroundColor: palette.body }}
        className="relative h-12 w-3.5 overflow-hidden rounded-t-sm rounded-b-[3px] border border-white/60 shadow-sm sm:h-14 sm:w-4"
      >
        <div
          style={{
            backgroundImage: `repeating-linear-gradient(-35deg, transparent, transparent 4px, ${palette.stripe} 4px, ${palette.stripe} 7px)`,
          }}
          className="absolute inset-0 opacity-70"
        />
      </div>
    </button>
  );
}
