"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";

export type ParticleTheme = "gift" | "garden" | "sunset" | "tactical";

interface FloatingParticlesProps {
  theme?: ParticleTheme;
  density?: "low" | "medium";
}

interface PetalSpec {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  rotateStart: number;
  sway: number;
  color: string;
}

interface StarSpec {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const PETAL_COLORS = ["#F6B7CA", "#F9D0DE", "#DFC9F5", "#F5E4AF", "#E48BA4"];
const SUNSET_PETALS = ["#F39BB6", "#F7C59F", "#E6B8D8", "#FCE3B4", "#D86C88"];

// Deterministic pseudo-random helper to guarantee zero hydration mismatch
function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function FloatingParticles({
  theme = "gift",
  density = "medium",
}: FloatingParticlesProps) {
  const prefersReducedMotion = useReducedMotion();

  const petalCount =
    theme === "tactical" ? 0 : density === "low" ? 8 : 14;
  const starCount = density === "low" ? 10 : 18;

  const petals = useMemo<PetalSpec[]>(() => {
    const palette = theme === "sunset" ? SUNSET_PETALS : PETAL_COLORS;
    return Array.from({ length: petalCount }, (_, i) => ({
      id: i,
      left: Math.round(seeded(i, 1) * 94 + 3),
      delay: Number((seeded(i, 2) * 8).toFixed(2)),
      duration: Number((10 + seeded(i, 3) * 7).toFixed(2)),
      size: Math.round(12 + seeded(i, 4) * 10),
      rotateStart: Math.round(seeded(i, 5) * 360),
      sway: Math.round((seeded(i, 6) - 0.5) * 70),
      color: palette[i % palette.length],
    }));
  }, [petalCount, theme]);

  const stars = useMemo<StarSpec[]>(() => {
    return Array.from({ length: starCount }, (_, i) => ({
      id: i,
      left: Math.round(seeded(i, 11) * 94 + 3),
      top: Math.round(seeded(i, 12) * 86 + 5),
      size: Math.round(
        theme === "sunset" || theme === "tactical"
          ? 4 + seeded(i, 13) * 4
          : 5 + seeded(i, 13) * 6
      ),
      delay: Number((seeded(i, 14) * 4).toFixed(2)),
      duration: Number((2.8 + seeded(i, 15) * 2.8).toFixed(2)),
      color:
        theme === "tactical"
          ? "#E5B84B"
          : theme === "sunset"
          ? "#FFE89E"
          : i % 2 === 0
          ? "#F9DA8B"
          : "#D8BCEE",
    }));
  }, [starCount, theme]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {stars.slice(0, 8).map((s) => (
          <span
            key={s.id}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
            }}
            className="absolute rounded-full opacity-40 blur-[0.5px]"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Twinkling Stars / Fireflies */}
      {stars.map((star) =>
        theme === "sunset" ? (
          <motion.span
            key={`firefly-${star.id}`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              boxShadow: `0 0 12px 3px rgba(255, 224, 130, 0.7)`,
            }}
            animate={{
              x: [0, 14, -10, 0],
              y: [0, -18, -6, 0],
              opacity: [0.2, 0.95, 0.35, 0.2],
              scale: [0.8, 1.25, 0.9, 0.8],
            }}
            transition={{
              duration: star.duration + 2.5,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full"
          />
        ) : (
          <motion.svg
            key={`star-${star.id}`}
            viewBox="0 0 24 24"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size * 1.8,
              height: star.size * 1.8,
            }}
            animate={{
              opacity: [0.18, 0.85, 0.18],
              scale: [0.75, 1.15, 0.75],
              rotate: [0, 25, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute"
          >
            <path
              d="M12 2L14.2 9.2L21.5 12L14.2 14.8L12 22L9.8 14.8L2.5 12L9.8 9.2L12 2Z"
              fill={star.color}
            />
          </motion.svg>
        )
      )}

      {/* Drifting Tulip Petals */}
      {petals.map((petal) => (
        <motion.svg
          key={`petal-${petal.id}`}
          viewBox="0 0 28 36"
          style={{
            left: `${petal.left}%`,
            top: "-8%",
            width: petal.size,
            height: petal.size * 1.25,
          }}
          initial={{
            y: "-5vh",
            x: 0,
            rotate: petal.rotateStart,
            opacity: 0,
          }}
          animate={{
            y: "112vh",
            x: [0, petal.sway, -petal.sway * 0.6, petal.sway * 0.4],
            rotate: [
              petal.rotateStart,
              petal.rotateStart + 140,
              petal.rotateStart + 280,
            ],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute will-change-transform"
        >
          <path
            d="M14 2C21 7 25 17 22 26C19.5 32 15.5 34 14 34C12.5 34 8.5 32 6 26C3 17 7 7 14 2Z"
            fill={petal.color}
            fillOpacity={0.82}
          />
          <path
            d="M14 6C15.5 14 15.5 24 14 32"
            stroke="#FFFFFF"
            strokeOpacity={0.35}
            strokeWidth="1"
            strokeLinecap="round"
          />
        </motion.svg>
      ))}
    </div>
  );
}
