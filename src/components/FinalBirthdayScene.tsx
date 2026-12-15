"use client";

import React, { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcw, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { FloatingParticles } from "@/components/FloatingParticles";
import { fireBirthdayConfetti } from "@/components/ConfettiEffect";
import { soundEngine } from "@/lib/soundEngine";

interface FinalBirthdaySceneProps {
  onReplay: () => void;
}

const SILHOUETTE_TULIPS = [
  { x: "7%", h: 92, color: "#D97592", delay: 0 },
  { x: "15%", h: 112, color: "#B58CE0", delay: 0.6 },
  { x: "23%", h: 86, color: "#E8B088", delay: 1.1 },
  { x: "32%", h: 104, color: "#E2809B", delay: 0.3 },
  { x: "68%", h: 102, color: "#B58CE0", delay: 0.8 },
  { x: "77%", h: 88, color: "#E2809B", delay: 0.2 },
  { x: "85%", h: 114, color: "#F2C38F", delay: 1.4 },
  { x: "93%", h: 90, color: "#D97592", delay: 0.5 },
];

export function FinalBirthdayScene({ onReplay }: FinalBirthdaySceneProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      fireBirthdayConfetti("dreamy");
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const signatureText =
    birthdayConfig.scene7.creatorSignature ??
    `A little world made just for you,\nwith love by ${birthdayConfig.creatorName}. ♡`;

  return (
    <section
      aria-label="Final Birthday Reveal"
      className="relative flex flex-1 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#3E2744] via-[#9D5B78] to-[#F7C59F] px-5 pt-16 pb-10 text-center text-ivory"
    >
      {/* Sunset Sun Glow & Dusk Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute bottom-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#FFE3A9]/80 via-[#F8AE9B]/45 to-transparent blur-3xl sm:h-[28rem] sm:w-[28rem]" />
      </div>

      {/* Fireflies & Falling Sunset Petals */}
      <FloatingParticles theme="sunset" density="medium" />

      {/* Center Message */}
      <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center pb-16">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-4 py-1 text-xs font-medium tracking-[0.22em] text-pastel-yellow uppercase backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {birthdayConfig.scene7.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="mt-6 font-serif text-3xl font-semibold leading-tight text-ivory drop-shadow-[0_4px_20px_rgba(40,15,35,0.35)] sm:text-5xl"
        >
          {birthdayConfig.scene7.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="mt-5 max-w-lg font-handwritten text-2xl text-pastel-yellow drop-shadow-sm sm:text-3xl"
        >
          {birthdayConfig.scene7.subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.75 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playSparkle();
              onReplay();
            }}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/40 bg-ivory/95 px-8 py-3.5 text-sm font-semibold tracking-wider text-burgundy-dark shadow-[0_18px_40px_-12px_rgba(32,12,28,0.45)] transition-all duration-300 hover:scale-105 hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory sm:text-base"
          >
            <RotateCcw className="h-4 w-4" />
            {birthdayConfig.scene7.replayButton}
          </button>

          <div
            aria-hidden="true"
            className="mt-2 h-px w-12 bg-gradient-to-r from-transparent via-ivory/45 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.2 : 1.0,
              delay: prefersReducedMotion ? 0 : 1.05,
              ease: "easeOut",
            }}
            className="whitespace-pre-line font-handwritten text-xl leading-snug tracking-wide text-ivory/90 drop-shadow-sm sm:text-2xl"
          >
            {signatureText}
          </motion.p>
        </motion.div>
      </div>

      {/* Sunset Tulip Horizon Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 overflow-hidden"
      >
        {SILHOUETTE_TULIPS.map((t, idx) => (
          <div
            key={idx}
            style={{
              left: t.x,
              animationDelay: `${t.delay}s`,
            }}
            className={`absolute bottom-4 -translate-x-1/2 ${
              !prefersReducedMotion ? "animate-tulip-sway" : ""
            }`}
          >
            <svg
              viewBox="0 0 60 120"
              style={{ height: t.h }}
              className="w-10 opacity-85 sm:w-12"
            >
              <path
                d="M30 42 Q28 80 30 118"
                stroke="#374C38"
                strokeWidth="3.5"
                fill="none"
              />
              <path
                d="M30 105 C14 90 12 70 18 55 C24 68 28 84 30 100 Z"
                fill="#2E4230"
              />
              <path
                d="M30 12 C40 18 44 34 38 46 C34 50 32 52 30 52 C28 52 26 50 22 46 C16 34 20 18 30 12 Z"
                fill={t.color}
              />
            </svg>
          </div>
        ))}

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-14 w-full"
        >
          <path
            d="M0,45 C320,10 680,70 1040,30 C1240,10 1380,35 1440,42 L1440,100 L0,100 Z"
            fill="#283529"
          />
        </svg>
      </div>
    </section>
  );
}
