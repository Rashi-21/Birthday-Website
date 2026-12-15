"use client";

import React, { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Clover,
  Crosshair,
  Heart,
  PackageOpen,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { birthdayConfig, type LootReward } from "@/config/birthday";
import { LootCrate } from "@/components/LootCrate";
import { FloatingParticles } from "@/components/FloatingParticles";
import { fireBirthdayConfetti } from "@/components/ConfettiEffect";
import { soundEngine } from "@/lib/soundEngine";

interface BGMIAirdropProps {
  onNext: () => void;
}

function RewardIcon({ icon }: { icon: LootReward["icon"] }) {
  switch (icon) {
    case "heart":
      return <Heart className="h-4 w-4 text-rose-300" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4 text-amber-300" />;
    case "clover":
      return <Clover className="h-4 w-4 text-emerald-300" />;
    case "trophy":
      return <Trophy className="h-4 w-4 text-tactical-gold" />;
  }
}

export function BGMIAirdrop({ onNext }: BGMIAirdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const [crateStatus, setCrateStatus] = useState<
    "ready" | "dropping" | "opened"
  >("ready");
  const [claimed, setClaimed] = useState(false);

  const triggerShake = useCallback(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    gsap.fromTo(
      containerRef.current,
      { x: -6, y: 4 },
      {
        x: 0,
        y: 0,
        duration: 0.35,
        ease: "elastic.out(1.2, 0.3)",
      }
    );
  }, [prefersReducedMotion]);

  const handleOpenCrate = () => {
    if (crateStatus !== "ready") return;
    soundEngine.unlock();
    soundEngine.playCrateDrop();
    setCrateStatus("dropping");

    window.setTimeout(() => {
      setCrateStatus("opened");
      fireBirthdayConfetti("tactical");
    }, 1150);
  };

  const handleClaimReward = () => {
    if (claimed) return;
    soundEngine.unlock();
    soundEngine.playSparkle();
    fireBirthdayConfetti("tactical");
    setClaimed(true);
  };

  return (
    <section
      ref={containerRef}
      aria-label="Birthday Airdrop Supply Crate"
      className="relative flex flex-1 w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0C1210] via-[#131E19] to-[#0A0F0D] px-5 pt-16 pb-8 text-[#F4EFE0]"
    >
      {/* Tactical Grid & Topo Background */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(229, 184, 75, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(229, 184, 75, 0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
        className="pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(229,184,75,0.14),transparent_62%)]"
      />

      <FloatingParticles theme="tactical" density="low" />

      {/* Miniature Original Battleground Radar Widget (Top Corner on Desktop, Inline on Mobile) */}
      <div className="relative z-20 mb-4 flex items-center gap-3 rounded-2xl border border-tactical-gold/25 bg-[#121A17]/90 px-3.5 py-2 shadow-lg sm:absolute sm:right-6 sm:top-20">
        <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg border border-tactical-gold/30 bg-[#1B2821]">
          {/* Topo Rings */}
          <svg viewBox="0 0 60 60" className="h-full w-full opacity-70">
            <circle
              cx="30"
              cy="30"
              r="22"
              fill="none"
              stroke="#E5B84B"
              strokeWidth="0.7"
              strokeDasharray="3 3"
            />
            <circle
              cx="30"
              cy="30"
              r="11"
              fill="none"
              stroke="#6E996B"
              strokeWidth="0.9"
            />
            <path
              d="M8 42 Q26 24 52 34"
              fill="none"
              stroke="#4A6B4F"
              strokeWidth="1.2"
            />
          </svg>
          {/* Radar Sweep */}
          {!prefersReducedMotion && (
            <div className="animate-radar absolute inset-0 bg-[conic-gradient(from_0deg,rgba(229,184,75,0.32)_0deg,transparent_65deg)]" />
          )}
          <Crosshair className="relative z-10 h-3.5 w-3.5 text-tactical-gold" />
        </div>
        <div className="text-left font-mono">
          <div className="text-[10px] tracking-widest text-tactical-gold/80">
            DROP ZONE • LIVE
          </div>
          <div className="text-xs font-semibold text-ivory">
            24.00°N / LIZA-HQ
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex w-full max-w-xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-tactical-gold/35 bg-tactical-olive/60 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.2em] text-tactical-gold uppercase"
        >
          {birthdayConfig.scene4.badge}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-3 font-serif text-3xl font-bold tracking-wide text-ivory sm:text-5xl"
        >
          {birthdayConfig.scene4.heading}
        </motion.h2>

        <p className="mt-2 font-mono text-xs text-emerald-100/65 sm:text-sm">
          {birthdayConfig.scene4.subheading}
        </p>

        {/* Supply Crate OR Golden Reward Card */}
        <div className="mt-6 w-full">
          <AnimatePresence mode="wait">
            {crateStatus !== "opened" ? (
              <motion.div
                key="crate-stage"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center gap-5"
              >
                <LootCrate
                  status={crateStatus}
                  onCrateClick={handleOpenCrate}
                  onShakeContainer={triggerShake}
                />

                <button
                  type="button"
                  onClick={handleOpenCrate}
                  disabled={crateStatus !== "ready"}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-tactical-gold/60 bg-gradient-to-r from-[#D5A332] via-[#E8BE54] to-[#C89328] px-7 py-3.5 font-mono text-sm font-bold tracking-wider text-[#141A16] shadow-[0_0_28px_rgba(229,184,75,0.35)] transition-all hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(229,184,75,0.55)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tactical-gold disabled:opacity-60"
                >
                  <PackageOpen className="h-4 w-4" />
                  {crateStatus === "dropping"
                    ? "UNLOCKING CRATE..."
                    : birthdayConfig.scene4.openCrateButton}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="reward-card"
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, type: "spring", stiffness: 130 }}
                className="glass-tactical relative mx-auto w-full max-w-md overflow-hidden rounded-3xl p-6 text-left shadow-[0_0_55px_rgba(229,184,75,0.22)] sm:p-7"
              >
                {/* Golden Top Shimmer Bar */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-tactical-gold to-transparent" />

                <div className="flex items-center justify-between border-b border-tactical-gold/20 pb-4">
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-tactical-gold/80 uppercase">
                      {birthdayConfig.scene4.rewardSubtitle}
                    </span>
                    <h3 className="mt-1 font-mono text-2xl font-bold tracking-wider text-tactical-gold sm:text-3xl">
                      {birthdayConfig.scene4.rewardTitle}
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-tactical-gold/40 bg-tactical-gold/15">
                    <Trophy className="h-6 w-6 text-tactical-gold" />
                  </div>
                </div>

                {/* Rewards List */}
                <ul className="mt-5 space-y-3">
                  {birthdayConfig.scene4.rewards.map((reward, idx) => (
                    <motion.li
                      key={reward.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + idx * 0.1 }}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-tactical-olive/80">
                          <RewardIcon icon={reward.icon} />
                        </span>
                        <span className="text-sm font-medium text-ivory sm:text-base">
                          {reward.value}
                        </span>
                      </div>
                      <span className="rounded-md border border-tactical-gold/30 bg-tactical-gold/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-tactical-gold uppercase">
                        {reward.rarity}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* Claim + Continue Controls */}
                <div className="mt-6 flex flex-col gap-3">
                  {!claimed ? (
                    <button
                      type="button"
                      onClick={handleClaimReward}
                      className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#D5A332] via-[#E8BE54] to-[#C89328] px-6 py-3 font-mono text-sm font-bold tracking-wider text-[#141A16] shadow-lg transition hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tactical-gold"
                    >
                      {birthdayConfig.scene4.claimButton}
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 py-2.5 font-mono text-xs font-semibold tracking-wider text-emerald-300"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      {birthdayConfig.scene4.claimedLabel}
                    </motion.div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSparkle();
                      onNext();
                    }}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-tactical-gold/35 bg-white/5 px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tactical-gold"
                  >
                    <span>{birthdayConfig.scene4.continueButton}</span>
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
