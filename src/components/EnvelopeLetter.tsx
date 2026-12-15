"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, MailOpen } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { FloatingParticles } from "@/components/FloatingParticles";
import { soundEngine } from "@/lib/soundEngine";

interface EnvelopeLetterProps {
  onNext: () => void;
}

export function EnvelopeLetter({ onNext }: EnvelopeLetterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"sealed" | "opening" | "unfolded">(
    "sealed"
  );

  const handleOpenEnvelope = () => {
    if (stage !== "sealed") return;
    soundEngine.unlock();
    soundEngine.playPaperFold();
    setStage("opening");

    window.setTimeout(() => {
      soundEngine.playSparkle();
      setStage("unfolded");
    }, 900);
  };

  return (
    <section
      aria-label="Personal Birthday Letter"
      className="relative flex flex-1 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5ECFA] via-[#FDF2F5] to-[#FFF9EE] px-5 pt-16 pb-8"
    >
      <FloatingParticles theme="gift" density="low" />

      <div className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3.5 py-1 text-xs font-medium tracking-[0.2em] text-burgundy uppercase"
        >
          <MailOpen className="h-3.5 w-3.5" />
          {birthdayConfig.scene6.eyebrow}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mt-3 font-serif text-3xl font-semibold text-burgundy-dark sm:text-5xl"
        >
          {birthdayConfig.scene6.heading}
        </motion.h2>

        <div className="mt-8 w-full">
          <AnimatePresence mode="wait">
            {stage !== "unfolded" ? (
              <motion.div
                key="envelope-stage"
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-6"
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  disabled={stage !== "sealed"}
                  aria-label="Open wax-sealed letter envelope"
                  className="group perspective-1200 relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-burgundy disabled:cursor-default"
                >
                  {/* Envelope Outer Shell */}
                  <div className="preserve-3d relative h-48 w-[min(86vw,320px)] rounded-2xl border border-[#E5CFAF] bg-gradient-to-br from-[#FFF9F0] via-[#FBF1E3] to-[#F3E1CC] shadow-[0_24px_55px_-18px_rgba(122,46,67,0.3)] transition-transform duration-300 group-hover:scale-[1.02] sm:h-60 sm:w-96">
                    {/* Inner Letter Peeking Out During Opening */}
                    <motion.div
                      animate={
                        stage === "opening"
                          ? { y: -56, opacity: 1 }
                          : { y: 6, opacity: 0.9 }
                      }
                      transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
                      className="absolute inset-x-4 top-3 z-10 h-36 rounded-xl border border-burgundy/10 bg-ivory p-4 shadow-sm"
                    >
                      <div className="h-2 w-24 rounded-full bg-burgundy/15" />
                      <div className="mt-2.5 h-2 w-40 rounded-full bg-burgundy/10" />
                      <div className="mt-2 h-2 w-32 rounded-full bg-burgundy/10" />
                    </motion.div>

                    {/* Envelope Front Pocket (Bottom & Side Flaps) */}
                    <svg
                      viewBox="0 0 384 240"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
                    >
                      <path
                        d="M0 0 L192 135 L0 240 Z"
                        fill="#F4E5D2"
                        stroke="#E2CCB2"
                        strokeWidth="1"
                      />
                      <path
                        d="M384 0 L192 135 L384 240 Z"
                        fill="#EFE0CB"
                        stroke="#E2CCB2"
                        strokeWidth="1"
                      />
                      <path
                        d="M0 240 L192 115 L384 240 Z"
                        fill="#FAF0E2"
                        stroke="#E2CCB2"
                        strokeWidth="1"
                      />
                    </svg>

                    {/* 3D Animated Top Flap */}
                    <motion.div
                      animate={
                        stage === "opening"
                          ? { rotateX: -172, zIndex: 5 }
                          : { rotateX: 0, zIndex: 30 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.2 : 0.6,
                        ease: "easeInOut",
                      }}
                      style={{ transformOrigin: "50% 0%" }}
                      className="preserve-3d absolute inset-x-0 top-0 z-30 h-36 sm:h-40"
                    >
                      <svg
                        viewBox="0 0 384 150"
                        preserveAspectRatio="none"
                        className="h-full w-full drop-shadow-sm"
                      >
                        <path
                          d="M0 0 H384 L192 140 Z"
                          fill="#FDF5EA"
                          stroke="#E2CCB2"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </motion.div>

                    {/* Burgundy Wax Seal */}
                    <motion.div
                      animate={
                        stage === "opening"
                          ? { scale: 1.25, opacity: 0, y: -12 }
                          : { scale: 1, opacity: 1, y: 0 }
                      }
                      transition={{ duration: 0.35 }}
                      className="absolute left-1/2 top-[48%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#D99BA9]/60 bg-gradient-to-br from-[#9C3B56] via-[#7A2E43] to-[#561B2B] shadow-[0_6px_16px_rgba(79,28,43,0.45)]"
                    >
                      <span className="font-serif text-base font-bold italic text-pastel-yellow">
                        {birthdayConfig.scene6.waxSealText}
                      </span>
                    </motion.div>
                  </div>
                </button>

                <p className="font-handwritten text-2xl text-burgundy/85">
                  {birthdayConfig.scene6.envelopeHint}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="unfolded-letter"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scaleY: 0.35, rotateX: -28, y: 24 }
                }
                animate={{ opacity: 1, scaleY: 1, rotateX: 0, y: 0 }}
                transition={{
                  duration: 0.72,
                  type: "spring",
                  stiffness: 110,
                  damping: 16,
                }}
                style={{ transformOrigin: "50% 0%" }}
                className="perspective-1200 mx-auto w-full max-w-xl"
              >
                <article className="parchment-lines relative overflow-hidden rounded-3xl border border-[#E5D3BE] bg-[#FFFDF8]/95 px-6 py-8 text-left shadow-[0_28px_70px_-24px_rgba(79,28,43,0.28)] sm:px-10 sm:py-10">
                  {/* Subtle Paper Fold Crease Line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-burgundy/10 to-transparent"
                  />

                  <div className="space-y-4">
                    {birthdayConfig.scene6.letterParagraphs.map((para, idx) => {
                      const isGreeting = idx === 0;
                      const isSignOff =
                        idx ===
                        birthdayConfig.scene6.letterParagraphs.length - 1;

                      return (
                        <motion.p
                          key={idx}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 8 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: prefersReducedMotion ? 0 : 0.12 + idx * 0.08,
                          }}
                          className={`whitespace-pre-line ${
                            isGreeting || isSignOff
                              ? "font-handwritten text-2xl font-semibold text-burgundy sm:text-3xl"
                              : "font-serif text-lg leading-relaxed text-burgundy-dark sm:text-xl"
                          }`}
                        >
                          {para}
                        </motion.p>
                      );
                    })}
                  </div>
                </article>

                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSparkle();
                      onNext();
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-burgundy to-[#9B3B56] px-7 py-3.5 text-sm font-semibold text-ivory shadow-[0_14px_30px_-10px_rgba(122,46,67,0.45)] transition hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy sm:text-base"
                  >
                    <span>{birthdayConfig.scene6.continueButton}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
