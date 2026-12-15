"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Feather } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { FloatingParticles } from "@/components/FloatingParticles";
import { soundEngine } from "@/lib/soundEngine";

interface PoetrySectionProps {
  onNext: () => void;
}

export function PoetrySection({ onNext }: PoetrySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const poems = birthdayConfig.scene5.poems;
  const activePoem = poems[activeIndex];

  const goTo = (index: number) => {
    if (index < 0 || index >= poems.length) return;
    soundEngine.unlock();
    soundEngine.playPaperFold();
    setActiveIndex(index);
  };

  return (
    <section
      aria-label="Poetry for Liza"
      className="relative flex flex-1 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDF7] via-[#FBF0F4] to-[#F3EAFA] px-5 pt-16 pb-8"
    >
      <FloatingParticles theme="gift" density="low" />

      {/* Warm Glowing Backdrop Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-pastel-yellow/45 via-blush/35 to-lavender/45 blur-3xl"
      />

      <div className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-blush/45 px-3.5 py-1 text-xs font-medium tracking-[0.2em] text-burgundy uppercase"
        >
          <Feather className="h-3.5 w-3.5" />
          {birthdayConfig.scene5.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mt-3 font-serif text-3xl font-semibold text-burgundy-dark sm:text-5xl"
        >
          {birthdayConfig.scene5.heading}
        </motion.h2>

        {/* Poem Selector Pills */}
        <div
          role="tablist"
          aria-label="Select a poem"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {poems.map((poem, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={poem.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => goTo(idx)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy sm:text-sm ${
                  isSelected
                    ? "bg-burgundy text-ivory shadow-md"
                    : "glass-dreamy text-burgundy/80 hover:bg-white/90"
                }`}
              >
                {poem.numberLabel}
              </button>
            );
          })}
        </div>

        {/* Parchment Poem Card */}
        <div className="mt-6 w-full max-w-xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={activePoem.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="parchment-lines relative overflow-hidden rounded-3xl border border-burgundy/12 bg-[#FFFDF8]/90 px-6 py-8 shadow-[0_24px_60px_-22px_rgba(122,46,67,0.22)] backdrop-blur-md sm:px-10 sm:py-10"
            >
              {/* Subtle Corner Flourish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-4 font-serif text-3xl text-burgundy/15"
              >
                ❦
              </div>

              <p className="text-xs font-semibold tracking-[0.22em] text-burgundy/60 uppercase">
                {activePoem.numberLabel} — {activePoem.title}
              </p>
              <p className="mt-1 font-handwritten text-xl text-burgundy/75">
                {activePoem.subtitle}
              </p>

              <div className="mt-6 space-y-3.5 sm:space-y-4">
                {activePoem.lines.map((line, lineIdx) => (
                  <motion.p
                    key={`${activePoem.id}-line-${lineIdx}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 12, filter: "blur(3px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : 0.16 + lineIdx * 0.24,
                      ease: "easeOut",
                    }}
                    className="font-serif text-xl italic leading-relaxed text-burgundy-dark sm:text-2xl"
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Poem Navigation + Continue */}
        <div className="mt-7 flex w-full max-w-xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous poem"
              className="glass-dreamy inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2.5 text-xs font-semibold text-burgundy transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === poems.length - 1}
              aria-label="Next poem"
              className="glass-dreamy inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2.5 text-xs font-semibold text-burgundy transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playSparkle();
              onNext();
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-burgundy to-[#9B3B56] px-7 py-3 text-sm font-semibold text-ivory shadow-[0_14px_30px_-10px_rgba(122,46,67,0.45)] transition hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy sm:text-base"
          >
            <span>{birthdayConfig.scene5.continueButton}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
