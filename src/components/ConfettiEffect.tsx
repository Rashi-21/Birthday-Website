"use client";

import confetti from "canvas-confetti";

export type ConfettiPreset = "dreamy" | "cake" | "tactical";

const PRESET_COLORS: Record<ConfettiPreset, string[]> = {
  dreamy: ["#F7B8CC", "#D7B9F0", "#FCE397", "#FFFDF7", "#9E3B57"],
  cake: ["#F49CB8", "#C8A8E9", "#FFE38E", "#FFFFFF", "#B8425B"],
  tactical: ["#E5B84B", "#F9DF8B", "#628B61", "#FFF3C4", "#D49B2A"],
};

export function fireBirthdayConfetti(preset: ConfettiPreset = "dreamy"): void {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = PRESET_COLORS[preset];

  void confetti({
    particleCount: 70,
    spread: 76,
    startVelocity: 38,
    origin: { y: 0.62 },
    colors,
    disableForReducedMotion: true,
  });

  window.setTimeout(() => {
    void confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: 0.12, y: 0.68 },
      colors,
      disableForReducedMotion: true,
    });
    void confetti({
      particleCount: 40,
      angle: 120,
      spread: 55,
      origin: { x: 0.88, y: 0.68 },
      colors,
      disableForReducedMotion: true,
    });
  }, 220);
}
