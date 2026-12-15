"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Flower2, Sparkles } from "lucide-react";
import { birthdayConfig, type TulipMessage } from "@/config/birthday";
import { TulipFlower } from "@/components/TulipFlower";
import { FloatingParticles } from "@/components/FloatingParticles";
import { soundEngine } from "@/lib/soundEngine";

interface TulipGardenProps {
  onNext: () => void;
}

export function TulipGarden({ onNext }: TulipGardenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedTulip, setSelectedTulip] = useState<TulipMessage | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);

  const handleSelectTulip = (tulip: TulipMessage) => {
    soundEngine.unlock();
    soundEngine.playSparkle();
    setSelectedTulip(tulip);
    setDiscoveredIds((prev) =>
      prev.includes(tulip.id) ? prev : [...prev, tulip.id]
    );
  };

  const totalTulips = birthdayConfig.scene3.tulips.length;

  return (
    <section
      aria-label="Liza's Interactive Tulip Garden"
      className="relative flex flex-1 w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FCE1EA] via-[#EFE0FA] to-[#FFF2D8] pt-20 pb-0"
    >
      {/* Dreamy Sky Sun Glow & Soft Clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-16 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#FFF7CE]/90 to-[#F9C6D7]/30 blur-3xl sm:h-80 sm:w-80" />
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { x: [-12, 18, -12] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-24 h-14 w-44 rounded-full bg-white/45 blur-xl"
        />
        <motion.div
          animate={
            prefersReducedMotion ? undefined : { x: [14, -14, 14] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-32 h-16 w-52 rounded-full bg-white/40 blur-xl"
        />
      </div>

      {/* Floating Petals & Stars */}
      <FloatingParticles theme="garden" density="medium" />

      {/* Header & Interactive Message Card */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center px-5 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/55 px-3.5 py-1 text-xs font-medium tracking-[0.2em] text-burgundy uppercase backdrop-blur-sm"
        >
          <Flower2 className="h-3.5 w-3.5" />
          {birthdayConfig.scene3.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-3 font-serif text-3xl font-semibold text-burgundy-dark sm:text-5xl"
        >
          {birthdayConfig.scene3.heading}
        </motion.h2>

        <p className="mt-2 text-xs text-burgundy/75 sm:text-sm">
          {birthdayConfig.scene3.subheading} •{" "}
          <span className="font-semibold text-burgundy">
            {discoveredIds.length}/{totalTulips} blooms discovered
          </span>
        </p>

        {/* Animated Message Card */}
        <div className="mt-5 flex min-h-[124px] w-full max-w-md items-center justify-center">
          <AnimatePresence mode="wait">
            {selectedTulip ? (
              <motion.div
                key={selectedTulip.id}
                initial={{ opacity: 0, y: 14, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 160 }}
                className="glass-dreamy relative w-full rounded-3xl px-6 py-5 text-center"
              >
                <div className="mb-1.5 flex items-center justify-center gap-2">
                  <span
                    style={{ backgroundColor: selectedTulip.petalHex }}
                    className="h-3 w-3 rounded-full border border-burgundy/20 shadow-xs"
                  />
                  <span className="text-xs font-semibold tracking-[0.18em] text-burgundy/75 uppercase">
                    {selectedTulip.label}
                  </span>
                </div>
                <p className="font-serif text-xl italic leading-snug text-burgundy-dark sm:text-2xl">
                  “{selectedTulip.message}”
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="tulip-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-dreamy flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-burgundy/80"
              >
                <Sparkles className="h-4 w-4 text-burgundy/70" />
                <span>Tap any tulip below to reveal its message</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tulip Meadow & Layered Animated Hills */}
      <div className="relative z-20 mt-4 flex w-full flex-col items-center">
        {/* Interactive Tulip Row */}
        <div className="relative z-20 mx-auto grid w-full max-w-2xl grid-cols-4 items-end justify-items-center gap-2 px-3 sm:gap-6 sm:px-8">
          {birthdayConfig.scene3.tulips.map((tulip) => (
            <div key={tulip.id} className="flex flex-col items-center">
              <TulipFlower
                tulip={tulip}
                isSelected={selectedTulip?.id === tulip.id}
                isDiscovered={discoveredIds.includes(tulip.id)}
                onSelect={handleSelectTulip}
              />
              <span className="mt-1 rounded-full bg-ivory/75 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-burgundy/80 backdrop-blur-xs sm:text-xs">
                {tulip.label.replace(" Tulip", "")}
              </span>
            </div>
          ))}
        </div>

        {/* Layered Rolling Hills + Swaying Grass SVG */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative -mt-10 h-28 w-full overflow-hidden sm:-mt-12 sm:h-36"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M0,90 C280,25 560,130 880,65 C1120,18 1310,60 1440,85 L1440,200 L0,200 Z"
              fill="#9CC097"
              fillOpacity="0.6"
            />
            <path
              d="M0,115 C320,165 660,55 1020,110 C1240,145 1360,95 1440,115 L1440,200 L0,200 Z"
              fill="#7CA477"
              fillOpacity="0.82"
            />
            <path
              d="M0,148 C360,118 780,178 1180,134 C1320,118 1400,138 1440,145 L1440,200 L0,200 Z"
              fill="#5D8759"
            />
          </svg>
        </div>

        {/* Next Scene CTA Floating Above Grass */}
        <div className="relative z-30 -mt-14 flex w-full justify-center bg-[#5D8759] px-5 pb-3 pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSparkle();
              onNext();
            }}
            className="glass-dreamy inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-burgundy shadow-lg transition-all duration-300 hover:scale-[1.04] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy sm:text-base"
          >
            <span>{birthdayConfig.scene3.continueButton}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
