"use client";

import { useEffect, useState } from "react";
import { FaPause, FaPlay, FaYoutube } from "react-icons/fa";
import { IconButton } from "@/components/atoms/IconButton";

const DEMO_SECONDS = 60;

/**
 * Demo player: it only simulates playback, because there are no videos yet.
 * Replace the contents with a <video> tag or a YouTube embed when they exist.
 */
export function VideoPlayer({ title }: { title: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const isRunning = isPlaying && seconds < DEMO_SECONDS;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  function togglePlayback() {
    if (seconds >= DEMO_SECONDS) {
      setSeconds(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  }

  return (
    <section
      aria-label={`Video: ${title}`}
      className="relative mx-auto flex aspect-video w-full max-w-[88rem] flex-col overflow-hidden rounded-card bg-surface-media"
    >
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isRunning ? "Pausar video" : "Reproducir video"}
        className="flex flex-1 items-center justify-center"
      >
        {isRunning ? (
          <span className="px-6 font-heading text-subtitle">Video de demostración</span>
        ) : (
          <FaYoutube aria-hidden className="size-24 lg:size-56" />
        )}
      </button>
      {(isPlaying || seconds > 0) && (
        <div className="flex items-center gap-3 bg-page/60 px-4 py-2">
          <IconButton label={isRunning ? "Pausar" : "Reproducir"} onClick={togglePlayback}>
            {isRunning ? <FaPause aria-hidden /> : <FaPlay aria-hidden />}
          </IconButton>
          <input
            type="range"
            min={0}
            max={DEMO_SECONDS}
            value={seconds}
            onChange={(event) => setSeconds(Number(event.target.value))}
            aria-label="Posición del video"
            className="w-full accent-ink"
          />
          <span className="text-sm tabular-nums">
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
          </span>
        </div>
      )}
    </section>
  );
}
