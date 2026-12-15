"use client";

import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface DemoVideoPlayerProps {
  src: string;
  poster?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function DemoVideoPlayer({ src, poster }: DemoVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [manualLock, setManualLock] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      setDuration(video.duration);
    }
  }, [src]);

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video || manualLock) return;
    if (!video.paused) {
      video.pause();
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setManualLock(true);
      video.play().catch(() => {});
    } else {
      setManualLock(false);
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && video.volume === 0) {
      video.volume = 0.8;
      setVolume(0.8);
    }
  };

  const handleVolumeChange = (nextVolume: number) => {
    const video = videoRef.current;
    if (!video) return;
    const clamped = Math.max(0, Math.min(1, nextVolume));
    video.volume = clamped;
    video.muted = clamped === 0;
    setVolume(clamped);
    setMuted(clamped === 0);
  };

  const handleSeek = (clientX: number, rect: DOMRect) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
    setCurrentTime(video.currentTime);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="rein-divider rein-surface-alt group relative overflow-hidden border-2 select-none"
    >
      <div className="relative aspect-video w-full bg-zinc-950">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={() => {
            const v = videoRef.current;
            if (!v) return;
            setCurrentTime(v.currentTime);
            if (Number.isFinite(v.duration) && v.duration > 0 && v.duration !== duration) {
              setDuration(v.duration);
            }
          }}
          onLoadedMetadata={() => {
            const v = videoRef.current;
            if (v && Number.isFinite(v.duration) && v.duration > 0) {
              setDuration(v.duration);
            }
          }}
          onDurationChange={() => {
            const v = videoRef.current;
            if (v && Number.isFinite(v.duration) && v.duration > 0) {
              setDuration(v.duration);
            }
          }}
          onCanPlay={() => {
            const v = videoRef.current;
            if (v && Number.isFinite(v.duration) && v.duration > 0 && duration === 0) {
              setDuration(v.duration);
            }
          }}
          className="h-full w-full cursor-pointer object-cover"
        />

        {/* Top status badge */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`px-2.5 py-1 font-mono text-xs font-bold uppercase shadow ${
              playing ? "rein-pink-bg" : "rein-surface rein-text rein-divider border"
            }`}
          >
            {playing ? "PLAYING" : "HOVER TO PLAY"}
          </span>
          {muted && (
            <span className="rein-surface rein-muted rein-divider border px-2 py-1 font-mono text-xs font-bold uppercase shadow">
              MUTED
            </span>
          )}
        </div>

        {/* Center play overlay when paused */}
        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play demo video"
            className="chamfer-btn rein-pink-bg absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center shadow-xl transition hover:scale-105"
          >
            <Play className="ml-0.5 h-7 w-7" />
          </button>
        )}
      </div>

      {/* Custom Rein-themed control bar */}
      <div className="rein-surface rein-divider flex flex-wrap items-center gap-3 border-t px-4 py-3 font-mono text-xs">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className="chamfer-btn rein-pink-bg inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center transition"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        {/* Seek / Progress bar */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          onClick={(e) => handleSeek(e.clientX, e.currentTarget.getBoundingClientRect())}
          onKeyDown={(e) => {
            if (!videoRef.current) return;
            if (e.key === "ArrowRight") videoRef.current.currentTime += 5;
            if (e.key === "ArrowLeft") videoRef.current.currentTime -= 5;
          }}
          className="rein-inset rein-divider relative flex h-3.5 min-w-32 flex-1 cursor-pointer items-center overflow-hidden border"
        >
          <div
            style={{ width: `${progressPct}%` }}
            className="rein-accent-bg h-full transition-all duration-100"
          />
          <span className="rein-pink-bg h-full w-1.5 shrink-0" />
        </div>

        <span className="rein-muted shrink-0 font-bold">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        {/* Custom Mute + Volume bar */}
        <div className="rein-surface-alt rein-divider flex items-center gap-2 border px-2.5 py-1">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="rein-text cursor-pointer transition hover:opacity-80"
          >
            {muted || volume === 0 ? (
              <VolumeX className="rein-pink-text h-4 w-4" />
            ) : (
              <Volume2 className="rein-accent-text h-4 w-4" />
            )}
          </button>

          <div
            role="slider"
            tabIndex={0}
            aria-label="Volume"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={muted ? 0 : Math.round(volume * 100)}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              handleVolumeChange((e.clientX - rect.left) / rect.width);
            }}
            className="rein-surface rein-divider relative h-2.5 w-16 cursor-pointer overflow-hidden border"
          >
            <div
              style={{ width: `${muted ? 0 : volume * 100}%` }}
              className="rein-pink-bg h-full transition-all duration-100"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Toggle fullscreen"
          className="rein-surface-alt rein-divider rein-text inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border transition hover:opacity-80"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
