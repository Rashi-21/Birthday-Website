"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useReducedMotion } from "motion/react";

interface LootCrateProps {
  status: "ready" | "dropping" | "opened";
  onCrateClick: () => void;
  onShakeContainer?: () => void;
}

export function LootCrate({
  status,
  onCrateClick,
  onShakeContainer,
}: LootCrateProps) {
  const prefersReducedMotion = useReducedMotion();
  const chuteGroupRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "dropping") return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        onShakeContainer?.();
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        chuteGroupRef.current,
        { y: -150, scale: 0.9, rotation: -3 },
        {
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 0.72,
          ease: "power3.in",
        }
      )
        .to(chuteGroupRef.current, {
          y: -10,
          duration: 0.14,
          ease: "power2.out",
          onStart: () => {
            onShakeContainer?.();
          },
        })
        .to(chuteGroupRef.current, {
          y: 0,
          duration: 0.16,
          ease: "bounce.out",
        })
        .to(
          lidRef.current,
          {
            y: -26,
            rotation: -14,
            duration: 0.45,
            ease: "back.out(1.7)",
          },
          "+=0.05"
        )
        .to(
          glowRef.current,
          {
            opacity: 1,
            scale: 1.25,
            duration: 0.5,
            ease: "power2.out",
          },
          "<"
        );
    });

    return () => ctx.revert();
  }, [status, prefersReducedMotion, onShakeContainer]);

  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <motion.div
        ref={chuteGroupRef}
        animate={
          status === "ready" && !prefersReducedMotion
            ? { y: [-8, 6, -8], rotate: [-1.5, 1.5, -1.5] }
            : undefined
        }
        transition={
          status === "ready"
            ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className="relative flex flex-col items-center"
      >
        {/* Parachute Canopy (fades out once crate lands & opens) */}
        <motion.div
          animate={{
            opacity: status === "opened" ? 0 : 1,
            scale: status === "opened" ? 0.7 : 1,
            y: status === "opened" ? -24 : 0,
          }}
          transition={{ duration: 0.5 }}
          aria-hidden="true"
          className="flex flex-col items-center"
        >
          <svg
            viewBox="0 0 220 96"
            className="h-20 w-44 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] sm:h-24 sm:w-52"
          >
            {/* Canopy Arc */}
            <path
              d="M15 62 C30 10 190 10 205 62 Q178 52 155 62 Q132 52 110 62 Q88 52 65 62 Q42 52 15 62 Z"
              fill="#354638"
              stroke="#E5B84B"
              strokeWidth="2"
            />
            {/* Center Gold Panel */}
            <path
              d="M80 22 C98 16 122 16 140 22 L155 62 Q132 52 110 62 Q88 52 65 62 Z"
              fill="#8E2E3A"
              fillOpacity="0.88"
            />
            {/* Suspension Cords */}
            <line
              x1="22"
              y1="61"
              x2="86"
              y2="95"
              stroke="#C4B694"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <line
              x1="65"
              y1="61"
              x2="96"
              y2="95"
              stroke="#C4B694"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <line
              x1="155"
              y1="61"
              x2="124"
              y2="95"
              stroke="#C4B694"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <line
              x1="198"
              y1="61"
              x2="134"
              y2="95"
              stroke="#C4B694"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
          </svg>
        </motion.div>

        {/* Golden Internal Loot Glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          style={{ opacity: status === "opened" ? 1 : 0 }}
          className="pointer-events-none absolute bottom-10 h-28 w-44 rounded-full bg-tactical-gold/45 blur-2xl"
        />

        {/* Tactical Supply Crate */}
        <button
          type="button"
          onClick={onCrateClick}
          disabled={status !== "ready"}
          aria-label="Open birthday airdrop supply crate"
          className="group relative -mt-1 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tactical-gold disabled:cursor-default"
        >
          {/* Crate Lid */}
          <div
            ref={lidRef}
            className="relative z-20 mx-auto h-6 w-40 rounded-t-lg border-2 border-tactical-gold/70 bg-gradient-to-r from-[#2D3B30] via-[#405242] to-[#28352A] shadow-md sm:w-44"
          >
            <div className="mx-auto mt-1.5 h-1.5 w-16 rounded-full bg-tactical-gold/80" />
          </div>

          {/* Crate Body */}
          <div className="relative z-10 flex h-28 w-36 flex-col items-center justify-center overflow-hidden rounded-b-xl border-2 border-tactical-gold/60 bg-gradient-to-br from-[#2C3A2E] via-[#1F2A22] to-[#151D17] shadow-[0_24px_45px_-12px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-32 sm:w-40">
            {/* Crimson Tactical Stripe */}
            <div className="absolute inset-x-0 top-3 h-4 bg-[#8E2E3A]/90 border-y border-tactical-gold/40" />

            {/* Original Emblem: Level 24 Crest */}
            <div className="relative z-10 mt-3 flex h-14 w-14 flex-col items-center justify-center rounded-lg border border-tactical-gold/70 bg-tactical-dark/85 shadow-inner">
              <span className="font-mono text-[9px] tracking-widest text-tactical-gold/80">
                DROP
              </span>
              <span className="font-mono text-lg font-bold leading-none text-tactical-gold">
                24
              </span>
            </div>

            {/* Corner Rivets */}
            <span className="absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-tactical-gold/60" />
            <span className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-tactical-gold/60" />
          </div>
        </button>
      </motion.div>
    </div>
  );
}
