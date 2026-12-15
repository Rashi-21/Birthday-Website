"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { GiftBox } from "@/components/GiftBox";
import { FloatingParticles } from "@/components/FloatingParticles";
import { MusicController } from "@/components/MusicController";
import { CursorGlow } from "@/components/CursorGlow";
import { birthdayConfig } from "@/config/birthday";
import { soundEngine } from "@/lib/soundEngine";

const BirthdayCake = dynamic(() =>
  import("@/components/BirthdayCake").then((mod) => mod.BirthdayCake)
);
const TulipGarden = dynamic(() =>
  import("@/components/TulipGarden").then((mod) => mod.TulipGarden)
);
const BGMIAirdrop = dynamic(() =>
  import("@/components/BGMIAirdrop").then((mod) => mod.BGMIAirdrop)
);
const PoetrySection = dynamic(() =>
  import("@/components/PoetrySection").then((mod) => mod.PoetrySection)
);
const EnvelopeLetter = dynamic(() =>
  import("@/components/EnvelopeLetter").then((mod) => mod.EnvelopeLetter)
);
const FinalBirthdayScene = dynamic(() =>
  import("@/components/FinalBirthdayScene").then(
    (mod) => mod.FinalBirthdayScene
  )
);

const SCENE_TITLES = [
  "The Surprise",
  "Make a Wish",
  "Tulip Garden",
  "Birthday Airdrop",
  "Poetry",
  "A Letter",
  "Golden Hour",
];

export function ExperienceOrchestrator() {
  const [scene, setScene] = useState<number>(1);
  const [maxUnlocked, setMaxUnlocked] = useState<number>(1);
  const [replayKey, setReplayKey] = useState<number>(0);

  const isDarkScene = scene === 4 || scene === 7;

  const advanceTo = useCallback((nextScene: number) => {
    setScene(nextScene);
    setMaxUnlocked((prev) => Math.max(prev, nextScene));
  }, []);

  const handleReplay = useCallback(() => {
    soundEngine.resetMusic();
    setScene(1);
    setMaxUnlocked(1);
    setReplayKey((k) => k + 1);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [scene]);

  const footerThemeByScene: Record<number, string> = {
    1: "bg-[#F3E9FA]/85 text-burgundy/80 backdrop-blur-md",
    2: "bg-[#F5ECFA]/85 text-burgundy/80 backdrop-blur-md",
    3: "bg-[#5D8759]/90 text-ivory/90 backdrop-blur-md",
    4: "bg-[#0A0F0D]/88 text-tactical-gold/85 backdrop-blur-md",
    5: "bg-[#F3EAFA]/85 text-burgundy/80 backdrop-blur-md",
    6: "bg-[#FFF9EE]/85 text-burgundy/80 backdrop-blur-md",
    7: "bg-[#283529]/90 text-ivory/90 backdrop-blur-md",
  };

  const footerText =
    birthdayConfig.footerCredit ??
    `Made with ♡ by ${birthdayConfig.creatorName}`;

  return (
    <div className="paper-grain relative flex min-h-[100dvh] w-full flex-col overflow-x-clip bg-gradient-to-b from-[#FFFDF7] via-[#FDF2F6] to-[#F4ECF9]">
      <CursorGlow darkTheme={scene === 4} />

      {/* Top Minimal HUD: Chapter Progress + Audio Controls */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div
          className={`pointer-events-auto rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-500 ${
            isDarkScene
              ? "border border-white/20 bg-black/35 text-ivory backdrop-blur-md"
              : "glass-dreamy text-burgundy"
          }`}
        >
          <span className="font-serif italic text-sm">
            {birthdayConfig.recipientName}
          </span>
          <span className="mx-1.5 opacity-50">•</span>
          <span>{birthdayConfig.age}</span>
        </div>

        {/* Interactive Chapter Dots (unlocked scenes only) */}
        <nav
          aria-label="Birthday story chapters"
          className={`pointer-events-auto hidden items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors duration-500 sm:flex ${
            isDarkScene
              ? "border border-white/20 bg-black/35 backdrop-blur-md"
              : "glass-dreamy"
          }`}
        >
          {SCENE_TITLES.map((title, index) => {
            const sceneNum = index + 1;
            const unlocked = sceneNum <= maxUnlocked;
            const active = sceneNum === scene;

            return (
              <button
                key={title}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (unlocked) setScene(sceneNum);
                }}
                title={unlocked ? title : "Locked chapter"}
                aria-label={`Chapter ${sceneNum}: ${title}`}
                aria-current={active ? "step" : undefined}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  active
                    ? isDarkScene
                      ? "w-6 bg-tactical-gold"
                      : "w-6 bg-burgundy"
                    : unlocked
                    ? isDarkScene
                      ? "w-2 cursor-pointer bg-white/55 hover:bg-white/85"
                      : "w-2 cursor-pointer bg-burgundy/40 hover:bg-burgundy/75"
                    : isDarkScene
                    ? "w-2 cursor-not-allowed bg-white/15"
                    : "w-2 cursor-not-allowed bg-burgundy/15"
                }`}
              />
            );
          })}
        </nav>

        <div className="pointer-events-auto">
          <MusicController darkTheme={scene === 4} />
        </div>
      </header>

      {/* Scene Transitions */}
      <main className="flex flex-1 flex-col">
        <AnimatePresence mode="wait">
          {scene === 1 && (
            <motion.div
              key={`scene-1-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.55 }}
              className="relative flex flex-1 flex-col w-full bg-gradient-to-b from-[#FFFDF7] via-[#FCEEF3] to-[#F3E9FA]"
            >
              <FloatingParticles theme="gift" density="medium" />
              <GiftBox onOpenComplete={() => advanceTo(2)} />
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key={`scene-2-${replayKey}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55 }}
              className="relative flex flex-1 flex-col w-full bg-gradient-to-b from-[#FFFDF7] via-[#FDF0F4] to-[#F5ECFA]"
            >
              <FloatingParticles theme="gift" density="low" />
              <BirthdayCake onNext={() => advanceTo(3)} />
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key={`scene-3-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-1 flex-col w-full"
            >
              <TulipGarden onNext={() => advanceTo(4)} />
            </motion.div>
          )}

          {scene === 4 && (
            <motion.div
              key={`scene-4-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-1 flex-col w-full"
            >
              <BGMIAirdrop onNext={() => advanceTo(5)} />
            </motion.div>
          )}

          {scene === 5 && (
            <motion.div
              key={`scene-5-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-1 flex-col w-full"
            >
              <PoetrySection onNext={() => advanceTo(6)} />
            </motion.div>
          )}

          {scene === 6 && (
            <motion.div
              key={`scene-6-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-1 flex-col w-full"
            >
              <EnvelopeLetter onNext={() => advanceTo(7)} />
            </motion.div>
          )}

          {scene === 7 && (
            <motion.div
              key={`scene-7-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-1 flex-col w-full"
            >
              <FinalBirthdayScene onReplay={handleReplay} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Subtle Personal Footer Credit */}
      <footer
        className={`sticky bottom-0 z-30 w-full py-2 text-center transition-colors duration-500 ${footerThemeByScene[scene]}`}
      >
        <p className="font-handwritten text-base font-medium tracking-wide sm:text-lg">
          {footerText}
        </p>
      </footer>
    </div>
  );
}
