"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Music, Sparkles, Wind } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { Candle } from "@/components/Candle";
import { fireBirthdayConfetti } from "@/components/ConfettiEffect";
import { soundEngine, type MusicPlaybackState } from "@/lib/soundEngine";

interface BirthdayCakeProps {
  onNext: () => void;
}

export function BirthdayCake({ onNext }: BirthdayCakeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"lit" | "blowing" | "celebrating">("lit");
  const [musicState, setMusicState] = useState<MusicPlaybackState>(() =>
    soundEngine.getState()
  );

  useEffect(() => {
    return soundEngine.subscribe(setMusicState);
  }, []);

  const handleBlowCandles = () => {
    if (stage !== "lit") return;
    soundEngine.unlock();
    soundEngine.playWindBlow();
    setStage("blowing");

    // Initiate birthday song synchronously inside user gesture for mobile browser compatibility
    void soundEngine.playBirthdaySong();

    window.setTimeout(() => {
      setStage("celebrating");
      soundEngine.playSparkle();
      fireBirthdayConfetti("cake");
    }, 620);
  };

  const candlesLit = stage === "lit" || stage === "blowing";

  return (
    <section
      aria-label="Birthday Cake Celebration"
      className="relative z-20 flex flex-1 w-full flex-col items-center justify-center px-5 pt-16 pb-8 text-center"
    >
      {/* Pre-blow Prompt OR Birthday Heading */}
      <div className="mb-6 min-h-[112px] max-w-xl sm:mb-8">
        <AnimatePresence mode="wait">
          {stage !== "celebrating" ? (
            <motion.div
              key="wish-prompt"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-xs font-medium tracking-[0.22em] text-burgundy/60 uppercase">
                Make a wish
              </span>
              <h1 className="font-serif text-3xl italic text-burgundy sm:text-4xl">
                {birthdayConfig.scene2.wishPrompt}
              </h1>
            </motion.div>
          ) : (
            <motion.div
              key="birthday-reveal"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, type: "spring", stiffness: 120 }}
              className="flex flex-col items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/60 px-3.5 py-1 text-xs font-medium tracking-[0.18em] text-burgundy uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Twenty-Four
              </span>
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-burgundy-dark sm:text-5xl">
                {birthdayConfig.scene2.heading}
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-burgundy/80 sm:text-base">
                {birthdayConfig.scene2.subheading}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Animated Cake Illustration Stage */}
      <motion.div
        initial={{ opacity: 0, y: 42, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, type: "spring", stiffness: 110, damping: 16 }}
        className="relative my-2 flex flex-col items-center"
      >
        {/* Warm Candlelight Glow Behind Cake */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: stage === "celebrating" ? 0.45 : 0.75,
            scale: stage === "celebrating" ? 1.15 : 1,
          }}
          transition={{ duration: 0.8 }}
          className="absolute -top-6 h-56 w-72 rounded-full bg-gradient-to-tr from-pastel-yellow/70 via-blush/50 to-lavender/50 blur-3xl"
        />

        {/* Wind Gust Animation Overlay */}
        <AnimatePresence>
          {stage === "blowing" && !prefersReducedMotion && (
            <motion.svg
              viewBox="0 0 320 90"
              initial={{ x: -90, opacity: 0 }}
              animate={{ x: 90, opacity: [0, 0.9, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 z-30 h-24 w-72 sm:w-80"
            >
              <path
                d="M10 34 Q90 12 190 34 T290 26"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
              <path
                d="M28 52 Q115 36 215 54 T305 48"
                fill="none"
                stroke="#F3D8EE"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeOpacity="0.8"
              />
              <path
                d="M50 68 Q135 58 235 70"
                fill="none"
                stroke="#FFF3C4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Candles + "24" Topper Row */}
        <div className="relative z-20 -mb-2 flex items-end justify-center gap-3 sm:gap-4">
          <Candle
            lit={candlesLit}
            blowing={stage === "blowing"}
            colorVariant="blush"
            onTap={handleBlowCandles}
            delay={0}
          />
          <Candle
            lit={candlesLit}
            blowing={stage === "blowing"}
            colorVariant="lavender"
            onTap={handleBlowCandles}
            delay={1}
          />

          {/* Elegant "24" Topper */}
          <div className="mx-1 flex flex-col items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E7C26B] bg-gradient-to-br from-[#FFF9E6] via-[#F7DF94] to-[#D8A84E] shadow-md sm:h-14 sm:w-14">
              <span className="font-serif text-xl font-bold text-burgundy-dark sm:text-2xl">
                {birthdayConfig.age}
              </span>
            </div>
            <div className="h-5 w-[2px] bg-[#D8A84E]" />
          </div>

          <Candle
            lit={candlesLit}
            blowing={stage === "blowing"}
            colorVariant="gold"
            onTap={handleBlowCandles}
            delay={2}
          />
          <Candle
            lit={candlesLit}
            blowing={stage === "blowing"}
            colorVariant="blush"
            onTap={handleBlowCandles}
            delay={3}
          />
        </div>

        {/* Custom Illustrated Two-Tier Pastel Cake */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Top Tier */}
          <div className="relative h-20 w-44 overflow-hidden rounded-t-2xl border border-white/80 bg-gradient-to-b from-[#FFFDF9] via-[#FCE6EE] to-[#F7D1DF] shadow-md sm:h-24 sm:w-52">
            {/* Frosting Drips */}
            <svg
              viewBox="0 0 200 36"
              preserveAspectRatio="none"
              className="absolute inset-x-0 top-0 h-8 w-full"
            >
              <path
                d="M0 0 H200 V14 Q185 28 170 14 Q155 32 140 16 Q125 26 110 14 Q95 30 80 15 Q65 28 50 14 Q35 28 20 15 Q10 24 0 14 Z"
                fill="#FFFDF7"
              />
            </svg>
            {/* Tiny Sugar Pearls */}
            <div className="absolute bottom-2.5 inset-x-4 flex justify-between">
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2 w-2 rounded-full bg-pastel-yellow shadow-xs"
                />
              ))}
            </div>
          </div>

          {/* Bottom Tier */}
          <div className="relative -mt-1 h-24 w-[min(74vw,264px)] overflow-hidden rounded-t-2xl rounded-b-xl border border-white/80 bg-gradient-to-b from-[#F4E9FC] via-[#EAD8F8] to-[#DFC6F2] shadow-[0_20px_40px_-15px_rgba(122,46,67,0.28)] sm:h-28 sm:w-76">
            {/* Scalloped Cream Icing */}
            <svg
              viewBox="0 0 280 40"
              preserveAspectRatio="none"
              className="absolute inset-x-0 top-0 h-9 w-full"
            >
              <path
                d="M0 0 H280 V14 Q262 34 245 16 Q227 32 210 15 Q192 34 175 16 Q157 30 140 15 Q122 34 105 16 Q87 30 70 15 Q52 32 35 16 Q17 30 0 14 Z"
                fill="#FFF8FB"
              />
            </svg>

            {/* Decorative Ribbon Band */}
            <div className="absolute inset-x-0 bottom-3 flex h-5 items-center justify-around bg-burgundy/12 px-5">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-burgundy/45"
                />
              ))}
            </div>
          </div>

          {/* Ceramic Cake Stand */}
          <div className="h-3.5 w-[min(84vw,296px)] rounded-full border border-white/90 bg-gradient-to-b from-white to-[#EFE6DF] shadow-md sm:w-84" />
          <div className="h-5 w-20 bg-gradient-to-b from-[#EAE0D8] to-[#DFD3C8]" />
          <div className="h-3 w-36 rounded-full bg-gradient-to-b from-[#F5ECE4] to-[#E3D6CB] shadow-sm" />
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col items-center gap-4">
        {stage !== "celebrating" ? (
          <motion.button
            type="button"
            onClick={handleBlowCandles}
            disabled={stage === "blowing"}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-burgundy to-[#9B3B56] px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-[0_14px_30px_-10px_rgba(122,46,67,0.5)] transition-all hover:shadow-[0_18px_36px_-10px_rgba(122,46,67,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy disabled:opacity-60 sm:text-base"
          >
            <Wind className="h-4 w-4" />
            {birthdayConfig.scene2.blowButton}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            {/* Fallback Music Button if Autoplay Was Blocked or Paused */}
            {(musicState.autoplayBlocked || !musicState.isPlaying) && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.unlock();
                  void soundEngine.playBirthdaySong();
                }}
                className="glass-dreamy inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-burgundy transition hover:bg-white sm:text-sm"
              >
                <Music className="h-4 w-4" />
                {birthdayConfig.scene2.playMusicPrompt}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playSparkle();
                onNext();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-burgundy to-[#9B3B56] px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-[0_14px_30px_-10px_rgba(122,46,67,0.45)] transition hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy sm:text-base"
            >
              <span>{birthdayConfig.scene2.continueButton}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
