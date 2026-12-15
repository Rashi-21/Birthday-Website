"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { TulipMessage } from "@/config/birthday";

interface TulipFlowerProps {
  tulip: TulipMessage;
  isSelected: boolean;
  isDiscovered: boolean;
  onSelect: (tulip: TulipMessage) => void;
}

export function TulipFlower({
  tulip,
  isSelected,
  isDiscovered,
  onSelect,
}: TulipFlowerProps) {
  const prefersReducedMotion = useReducedMotion();

  const innerShade =
    tulip.color === "white"
      ? "#ECE2D0"
      : tulip.color === "pink"
      ? "#DE7296"
      : tulip.color === "purple"
      ? "#9475C8"
      : "#8F273E";

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(tulip)}
      aria-label={`${tulip.label}: ${
        isDiscovered ? tulip.message : "Tap to read wish"
      }`}
      aria-pressed={isSelected}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.07, y: -4 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
    >
      {/* Active Bloom Halo */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isSelected ? 0.9 : isDiscovered ? 0.45 : 0.2,
          scale: isSelected ? 1.25 : 1,
        }}
        transition={{ duration: 0.45 }}
        style={{ backgroundColor: tulip.petalHex }}
        className="absolute top-1 h-16 w-16 rounded-full blur-xl sm:h-20 sm:w-20"
      />

      {/* Undiscovered Subtle Pulse Indicator */}
      {!isDiscovered && (
        <span
          aria-hidden="true"
          className="animate-pulse-soft absolute -top-2 right-1 z-20 h-2.5 w-2.5 rounded-full bg-ivory shadow-[0_0_8px_rgba(255,253,247,0.95)]"
        />
      )}

      {/* Swaying Tulip SVG */}
      <div
        style={{
          animationDelay: `${tulip.swayDelay}s`,
          transformOrigin: "bottom center",
        }}
        className={`relative z-10 ${
          !prefersReducedMotion ? "animate-tulip-sway" : ""
        }`}
      >
        <svg
          viewBox="0 0 110 210"
          style={{
            height: `${Math.round(tulip.stemHeight * tulip.scale)}px`,
          }}
          className="w-16 overflow-visible drop-shadow-[0_12px_16px_rgba(79,28,43,0.14)] sm:w-20"
        >
          <defs>
            <linearGradient
              id={`stem-${tulip.id}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#6E996B" />
              <stop offset="100%" stopColor="#4A7348" />
            </linearGradient>
            <linearGradient
              id={`petal-${tulip.id}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={tulip.accentHex} />
              <stop offset="55%" stopColor={tulip.petalHex} />
              <stop offset="100%" stopColor={innerShade} />
            </linearGradient>
          </defs>

          {/* Graceful Stem */}
          <path
            d="M55 74 Q52 136 55 206"
            fill="none"
            stroke={`url(#stem-${tulip.id})`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Left Leaf */}
          <path
            d="M54 186 C26 164 18 128 24 98 C34 114 48 140 54 172 Z"
            fill="#5E8B5B"
          />
          <path
            d="M54 184 C34 156 26 126 24 98"
            fill="none"
            stroke="#82B07E"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />

          {/* Right Leaf */}
          <path
            d="M56 176 C80 154 90 120 82 92 C72 108 62 134 56 164 Z"
            fill="#4F794D"
          />

          {/* Tulip Cup — Back Petals */}
          <path
            d="M55 18 C68 20 82 35 76 58 C71 72 62 78 55 78 C48 78 39 72 34 58 C28 35 42 20 55 18 Z"
            fill={innerShade}
            fillOpacity={0.9}
          />

          {/* Tulip Cup — Left Petal */}
          <path
            d="M54 78 C32 76 20 58 24 34 C26 22 36 16 42 22 C49 30 52 54 54 78 Z"
            fill={`url(#petal-${tulip.id})`}
          />

          {/* Tulip Cup — Right Petal */}
          <path
            d="M56 78 C78 76 90 58 86 34 C84 22 74 16 68 22 C61 30 58 54 56 78 Z"
            fill={`url(#petal-${tulip.id})`}
          />

          {/* Tulip Cup — Front Center Petal */}
          <path
            d="M55 14 C67 24 72 48 66 68 C62 76 58 79 55 79 C52 79 48 76 44 68 C38 48 43 24 55 14 Z"
            fill={tulip.accentHex}
            stroke={tulip.petalHex}
            strokeWidth="1.2"
          />

          {/* Delicate Center Highlight */}
          <path
            d="M55 21 C59 35 59 54 55 72"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={tulip.color === "white" ? 0.8 : 0.42}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </motion.button>
  );
}
