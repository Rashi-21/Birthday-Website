"use client";

import React, { useEffect, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { soundEngine, type MusicPlaybackState } from "@/lib/soundEngine";

interface MusicControllerProps {
  darkTheme?: boolean;
}

export function MusicController({ darkTheme = false }: MusicControllerProps) {
  const [state, setState] = useState<MusicPlaybackState>(() =>
    soundEngine.getState()
  );

  useEffect(() => {
    return soundEngine.subscribe(setState);
  }, []);

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => {
          soundEngine.unlock();
          void soundEngine.toggleBirthdaySong();
        }}
        aria-label={
          state.isPlaying ? "Pause birthday music" : "Play birthday music"
        }
        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
          darkTheme
            ? "bg-tactical-olive/80 text-tactical-gold border border-tactical-gold/30 hover:bg-tactical-olive focus-visible:outline-tactical-gold"
            : "glass-dreamy text-burgundy hover:bg-white/90 focus-visible:outline-burgundy"
        }`}
      >
        <Music2
          className={`h-3.5 w-3.5 ${state.isPlaying ? "animate-pulse" : ""}`}
        />
        <span className="hidden sm:inline">
          {state.isPlaying ? "Playing" : "Music"}
        </span>
        {state.isPlaying ? (
          <Pause className="h-3 w-3" />
        ) : (
          <Play className="h-3 w-3" />
        )}
      </button>

      <button
        type="button"
        onClick={() => {
          soundEngine.unlock();
          soundEngine.toggleMute();
        }}
        aria-label={state.isMuted ? "Unmute sound" : "Mute sound"}
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
          darkTheme
            ? "bg-tactical-olive/80 text-tactical-gold border border-tactical-gold/30 hover:bg-tactical-olive focus-visible:outline-tactical-gold"
            : "glass-dreamy text-burgundy hover:bg-white/90 focus-visible:outline-burgundy"
        }`}
      >
        {state.isMuted ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
