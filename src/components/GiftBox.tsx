"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { fireBirthdayConfetti } from "@/components/ConfettiEffect";
import { soundEngine } from "@/lib/soundEngine";

interface GiftBoxProps {
  onOpenComplete: () => void;
}

const SPARKLE_RAYS = [
  { angle: -60, distance: 105, delay: 0.05, size: 16 },
  { angle: -30, distance: 125, delay: 0.1, size: 12 },
  { angle: 0, distance: 135, delay: 0.02, size: 18 },
  { angle: 32, distance: 122, delay: 0.08, size: 13 },
  { angle: 62, distance: 102, delay: 0.12, size: 15 },
  { angle: -18, distance: 88, delay: 0.16, size: 10 },
  { angle: 20, distance: 92, delay: 0.14, size: 11 },
];

export function GiftBox({ onOpenComplete }: GiftBoxProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "untying" | "opening">("idle");

  const handleOpen = () => {
    if (phase !== "idle") return;
    soundEngine.unlock();
    soundEngine.playGiftOpen();
    setPhase("untying");

    window.setTimeout(() => {
      setPhase("opening");
      soundEngine.playSparkle();
      fireBirthdayConfetti("dreamy");
    }, 480);

    window.setTimeout(() => {
      onOpenComplete();
    }, 1750);
  };

  return (
    <section
      aria-label="Birthday Gift Box"
      className="relative z-20 flex flex-1 w-full flex-col items-center justify-center px-6 py-16 text-center"
    >
      {/* Top Teaser Text */}
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="mb-10 max-w-md font-serif text-2xl italic tracking-wide text-burgundy sm:mb-12 sm:text-3xl"
      >
        {birthdayConfig.scene1.teaser}
      </motion.p>

      {/* Interactive 3D Gift Box Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86, y: 24 }}
        animate={
          phase === "idle" && !prefersReducedMotion
            ? {
                opacity: 1,
                scale: 1,
                y: [0, -11, 0],
              }
            : { opacity: 1, scale: phase === "opening" ? 1.04 : 1, y: 0 }
        }
        transition={
          phase === "idle" && !prefersReducedMotion
            ? {
                opacity: { duration: 0.8 },
                scale: { duration: 0.8, type: "spring" },
                y: {
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : { duration: 0.45, ease: "easeOut" }
        }
        className="relative flex items-center justify-center"
      >
        {/* Ambient Halo Behind Box */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: phase === "opening" ? [1, 1.45, 1.3] : [0.95, 1.08, 0.95],
            opacity: phase === "opening" ? [0.55, 0.95, 0.7] : [0.4, 0.65, 0.4],
          }}
          transition={{
            duration: phase === "opening" ? 0.9 : 4,
            repeat: phase === "opening" ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-64 w-64 rounded-full bg-gradient-to-tr from-blush/70 via-pastel-yellow/60 to-lavender/70 blur-3xl sm:h-80 sm:w-80"
        />

        {/* Sparkle Burst on Lid Open */}
        {phase === "opening" && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-1/2 z-30 -translate-x-1/2"
          >
            {SPARKLE_RAYS.map((ray, i) => {
              const rad = (ray.angle * Math.PI) / 180;
              const tx = Math.sin(rad) * ray.distance;
              const ty = -Math.cos(rad) * ray.distance;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 20, opacity: 0, scale: 0.3 }}
                  animate={{
                    x: tx,
                    y: ty,
                    opacity: [0, 1, 0],
                    scale: [0.4, 1.25, 0.5],
                    rotate: [0, 90],
                  }}
                  transition={{
                    duration: 1.05,
                    delay: ray.delay,
                    ease: "easeOut",
                  }}
                  className="absolute text-burgundy"
                >
                  <Sparkles
                    style={{ width: ray.size, height: ray.size }}
                    className="fill-pastel-yellow text-burgundy/80 drop-shadow-[0_0_8px_rgba(249,218,139,0.9)]"
                  />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Clickable 3D Gift Box */}
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase !== "idle"}
          aria-label="Open Liza's birthday gift box"
          className="group relative cursor-pointer rounded-3xl p-4 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-burgundy disabled:cursor-default"
        >
          <div className="perspective-1200 relative flex h-52 w-52 flex-col items-center justify-end sm:h-60 sm:w-60">
            {/* Soft Ground Shadow */}
            <motion.div
              aria-hidden="true"
              animate={
                phase === "idle" && !prefersReducedMotion
                  ? { scaleX: [1, 0.88, 1], opacity: [0.22, 0.14, 0.22] }
                  : { scaleX: 1.05, opacity: 0.24 }
              }
              transition={{
                duration: 3.6,
                repeat: phase === "idle" ? Infinity : 0,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 h-5 w-44 rounded-full bg-burgundy/25 blur-md sm:w-52"
            />

            {/* 3D Lid + Bow Assembly */}
            <motion.div
              animate={
                phase === "opening"
                  ? {
                      rotateX: -118,
                      y: -26,
                      z: 18,
                      opacity: 0.92,
                    }
                  : phase === "untying"
                  ? { y: -4, rotateZ: -1.5 }
                  : { rotateX: 0, y: 0, z: 0 }
              }
              transition={{
                duration: phase === "opening" ? 0.72 : 0.35,
                type: "spring",
                stiffness: 150,
                damping: 16,
              }}
              style={{ transformOrigin: "50% 100%" }}
              className="preserve-3d relative z-20 flex w-[184px] flex-col items-center sm:w-[214px]"
            >
              {/* Satin Bow */}
              <div className="relative -mb-1.5 flex items-end justify-center">
                {/* Left Bow Loop */}
                <motion.div
                  animate={
                    phase !== "idle"
                      ? { x: -24, y: -6, rotate: -38, opacity: 0, scale: 0.8 }
                      : { x: 0, y: 0, rotate: -14, opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="h-9 w-12 rounded-full rounded-br-none border-2 border-[#C86D88]/60 bg-gradient-to-br from-[#9D3E58] via-[#B8526F] to-[#7A2E43] shadow-md sm:h-10 sm:w-14"
                />
                {/* Center Knot */}
                <motion.div
                  animate={
                    phase !== "idle"
                      ? { scale: 0.4, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.35 }}
                  className="z-10 -mx-2.5 h-6 w-6 rounded-full border border-[#F5D399]/60 bg-gradient-to-b from-[#B8526F] to-[#7A2E43] shadow"
                />
                {/* Right Bow Loop */}
                <motion.div
                  animate={
                    phase !== "idle"
                      ? { x: 24, y: -6, rotate: 38, opacity: 0, scale: 0.8 }
                      : { x: 0, y: 0, rotate: 14, opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="h-9 w-12 rounded-full rounded-bl-none border-2 border-[#C86D88]/60 bg-gradient-to-bl from-[#9D3E58] via-[#B8526F] to-[#7A2E43] shadow-md sm:h-10 sm:w-14"
                />
              </div>

              {/* Lid Cap */}
              <div className="relative h-11 w-full overflow-hidden rounded-xl border border-white/80 bg-gradient-to-br from-[#FFFDF9] via-[#FCE4EC] to-[#F3C8D7] shadow-[0_10px_22px_-8px_rgba(122,46,67,0.3)] sm:h-12">
                {/* Lid Horizontal Sheen */}
                <div className="absolute inset-x-0 top-0 h-2 bg-white/65" />
                {/* Lid Ribbon Band */}
                <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#8E354E] via-[#B24D69] to-[#7A2E43] shadow-inner sm:w-9" />
                {/* Subtle Gold Trim */}
                <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 border-x border-[#F3D89B]/60 sm:w-9" />
              </div>
            </motion.div>

            {/* Inner Glowing Cavity Revealed When Opening */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: phase === "opening" ? 1 : 0,
                scale: phase === "opening" ? 1 : 0.7,
              }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute bottom-32 z-10 h-14 w-36 rounded-full bg-gradient-to-t from-pastel-yellow via-[#FFE3F0] to-transparent blur-md sm:bottom-36 sm:w-44"
            />

            {/* Box Base */}
            <div className="relative z-10 -mt-1 h-36 w-[170px] overflow-hidden rounded-b-2xl rounded-t-md border border-white/75 bg-gradient-to-br from-[#FFF9FB] via-[#FADCE7] to-[#EBD9F4] shadow-[0_24px_45px_-16px_rgba(122,46,67,0.35)] transition-transform duration-300 group-hover:scale-[1.02] sm:h-42 sm:w-[198px]">
              {/* Soft Top Lip Shadow under Lid */}
              <div className="absolute inset-x-0 top-0 h-3 bg-burgundy/10" />

              {/* Vertical Satin Ribbon */}
              <motion.div
                animate={
                  phase === "untying"
                    ? { scaleX: 1.08, opacity: 0.9 }
                    : phase === "opening"
                    ? { y: 12, opacity: 0.75 }
                    : { scaleX: 1, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.45 }}
                className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 border-x border-[#F3D89B]/55 bg-gradient-to-r from-[#8E354E] via-[#B24D69] to-[#7A2E43] sm:w-9"
              />

              {/* Horizontal Satin Ribbon */}
              <motion.div
                animate={
                  phase === "untying"
                    ? { scaleY: 1.08, opacity: 0.85 }
                    : phase === "opening"
                    ? { opacity: 0.5 }
                    : { scaleY: 1, opacity: 1 }
                }
                transition={{ duration: 0.45 }}
                className="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 border-y border-[#F3D89B]/50 bg-gradient-to-b from-[#9E3E59] via-[#B44F6B] to-[#7A2E43]/95 sm:h-8"
              />

              {/* Center Monogram Tag */}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3D89B] bg-ivory/95 shadow-md">
                <span className="font-serif text-lg font-semibold italic text-burgundy">
                  {birthdayConfig.age}
                </span>
              </div>
            </div>
          </div>
        </button>
      </motion.div>

      {/* Bottom CTA Copy */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="mt-8 flex flex-col items-center gap-3"
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase !== "idle"}
          className="glass-dreamy cursor-pointer rounded-full px-7 py-3 font-handwritten text-2xl font-semibold text-burgundy transition-all duration-300 hover:scale-105 hover:bg-white/90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy disabled:opacity-60 sm:text-3xl"
        >
          {birthdayConfig.scene1.cta}
        </button>
        <span className="text-xs tracking-[0.18em] text-burgundy/60 uppercase">
          {birthdayConfig.scene1.hint}
        </span>
      </motion.div>
    </section>
  );
}
