"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Volume2, VolumeX, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

export type MediaState =
  | "checking"      // Initial hydration check
  | "static"        // Already played, reduced motion, or unsupported
  | "loading"       // First-time visit, video loading/waiting to play
  | "playing"       // Confirmed playback running
  | "transitioning"  // Fading out (700ms opacity transition)
  | "completed";    // Finished transition, video unmounted

export interface HeroCardMediaProps {
  videoSrc?: string;
  standingImageSrc?: string;
  sittingImageSrc?: string;
  fallbackMedia?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  onStateChange?: (state: MediaState) => void;
}

const SESSION_KEY = "bb_intro_video_played";

function isStorageAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const testKey = "__bb_session_test__";
    window.sessionStorage.setItem(testKey, "1");
    window.sessionStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function checkHasPlayed(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return true;
  }
}

function markVideoAsPlayed(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, "true");
  } catch {
    // Gracefully handle storage errors
  }
}

function checkReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroCardMedia({
  videoSrc = "/intro-video.mp4",
  standingImageSrc = "/images/hero/image.png",
  sittingImageSrc = "/images/branch-character.png",
  fallbackMedia,
  children,
  className,
  onStateChange,
}: HeroCardMediaProps) {
  const [mediaState, setMediaState] = useState<MediaState>("checking");
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isMountedRef = useRef(false);
  const hasTransitionedRef = useRef(false);
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);

  // Notify parent if callback provided
  useEffect(() => {
    onStateChange?.(mediaState);
  }, [mediaState, onStateChange]);

  // Handle standard transition (700ms crossfade on ended / timeout / failure)
  const triggerTransition = useCallback(() => {
    if (hasTransitionedRef.current) return;
    hasTransitionedRef.current = true;

    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = null;
    }

    markVideoAsPlayed();

    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // Ignore pause errors
      }
    }

    // Skip crossfade if reduced motion is requested
    if (checkReducedMotion()) {
      setMediaState("completed");
      return;
    }

    setMediaState("transitioning");

    transitionTimeoutRef.current = setTimeout(() => {
      if (isMountedRef.current) {
        setMediaState("completed");
      }
    }, 700);
  }, []);

  // Handle Skip button: immediately switch to static image & clean up
  const handleSkip = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (hasTransitionedRef.current) return;
      hasTransitionedRef.current = true;

      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
        transitionTimeoutRef.current = null;
      }

      markVideoAsPlayed();

      if (videoRef.current) {
        try {
          videoRef.current.pause();
        } catch {
          // Ignore
        }
      }

      setMediaState("completed");
    },
    []
  );

  // Initial hydration check
  useEffect(() => {
    isMountedRef.current = true;

    // Check storage availability
    if (!isStorageAvailable()) {
      setMediaState("static");
      return;
    }

    // Respect reduced motion
    if (checkReducedMotion()) {
      markVideoAsPlayed();
      setMediaState("static");
      return;
    }

    // Check session flag
    if (checkHasPlayed()) {
      setMediaState("static");
      return;
    }

    // First visit in this tab session: eligible for video intro
    setMediaState("loading");

    return () => {
      isMountedRef.current = false;
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      if (transitionTimeoutRef.current) clearTimeout(transitionTimeoutRef.current);
    };
  }, []);

  // Listen for dynamic changes to prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        markVideoAsPlayed();
        if (hasTransitionedRef.current) return;
        hasTransitionedRef.current = true;
        if (videoRef.current) {
          try {
            videoRef.current.pause();
          } catch {
            // Ignore
          }
        }
        setMediaState("completed");
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMotionChange);
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    } else if ("addListener" in mediaQuery) {
      // Compatibility fallback
      const mql = mediaQuery as {
        addListener: (fn: (e: MediaQueryListEvent) => void) => void;
        removeListener: (fn: (e: MediaQueryListEvent) => void) => void;
      };
      mql.addListener(handleMotionChange);
      return () => mql.removeListener(handleMotionChange);
    }
  }, []);

  // Tab visibility management (Page Visibility API)
  useEffect(() => {
    const handleVisibilityChange = () => {
      const video = videoRef.current;
      if (!video) return;

      if (document.hidden) {
        if (!video.paused && !video.ended && mediaState === "playing") {
          wasPlayingBeforeHideRef.current = true;
          try {
            video.pause();
          } catch {
            // Ignore
          }
        } else {
          wasPlayingBeforeHideRef.current = false;
        }
      } else {
        // Tab is visible again
        if (
          wasPlayingBeforeHideRef.current &&
          mediaState === "playing" &&
          !hasTransitionedRef.current
        ) {
          const resumePromise = video.play();
          if (resumePromise !== undefined) {
            resumePromise.catch(() => {
              // Could not resume video playback; gracefully switch to gallery
              markVideoAsPlayed();
              triggerTransition();
            });
          }
        }
        wasPlayingBeforeHideRef.current = false;
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [mediaState, triggerTransition]);

  // Loading state & Autoplay initiation
  useEffect(() => {
    if (mediaState !== "loading") return;

    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    // Bounded startup timeout (3500ms)
    loadingTimeoutRef.current = setTimeout(() => {
      if (!hasTransitionedRef.current && isMountedRef.current) {
        markVideoAsPlayed();
        triggerTransition();
      }
    }, 3500);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay rejected or blocked by OS / browser policy
        if (!hasTransitionedRef.current && isMountedRef.current) {
          markVideoAsPlayed();
          triggerTransition();
        }
      });
    }

    return () => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
        loadingTimeoutRef.current = null;
      }
    };
  }, [mediaState, triggerTransition]);

  // Playback confirmed handler
  const handlePlaying = () => {
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
      loadingTimeoutRef.current = null;
    }
    if (!hasTransitionedRef.current) {
      setMediaState("playing");
      markVideoAsPlayed();
    }
  };

  // Video error handler
  const handleError = () => {
    markVideoAsPlayed();
    triggerTransition();
  };

  // Mute / Unmute toggle
  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    } else {
      setIsMuted((prev) => !prev);
    }
  };

  const showVideoLayer =
    mediaState === "loading" ||
    mediaState === "playing" ||
    mediaState === "transitioning";

  return (
    <div className={cn("absolute inset-0 w-full h-full", className)}>
      {/* Background Media Container (clipped to card curvature) */}
      <div className="relative w-full h-full rounded-[20px] overflow-hidden">
        {fallbackMedia ?? children}

        {/* Video Intro Layer */}
        {showVideoLayer && (
          <div
            className={cn(
              "absolute inset-0 z-[5] overflow-hidden transition-opacity duration-700 ease-in-out",
              mediaState === "transitioning" ? "opacity-0 pointer-events-none" : "opacity-100"
            )}
          >
            <video
              ref={videoRef}
              src={videoSrc}
              playsInline
              autoPlay
              muted
              preload="auto"
              onPlaying={handlePlaying}
              onEnded={triggerTransition}
              onError={handleError}
              className="w-full h-full object-cover object-center pointer-events-none"
            />

            {/* Gentle dark gradient overlay for bottom control visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Skip and Audio Controls */}
            {(mediaState === "playing" || mediaState === "loading") && (
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 flex items-center gap-2 select-none pointer-events-auto">
                {/* Mute/Unmute Control */}
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
                  className="h-10 px-3 sm:px-3.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white border border-white/20 shadow-md flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 active:scale-95 min-w-[44px] min-h-[44px]"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-white/90" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-orange-400" aria-hidden="true" />
                  )}
                  <span className="hidden xs:inline">{isMuted ? "Unmute" : "Mute"}</span>
                </button>

                {/* Skip Intro Control */}
                <button
                  type="button"
                  onClick={handleSkip}
                  aria-label="Skip intro video"
                  className="h-10 px-3.5 sm:px-4 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white border border-white/20 shadow-md flex items-center gap-1.5 sm:gap-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 active:scale-95 min-w-[44px] min-h-[44px]"
                >
                  <span>Skip</span>
                  <SkipForward className="w-4 h-4 text-white/90" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sitting on Branch Characters (3D Bridge Layout - Desktop Only) */}
      <Image
        src="/images/hero/branch-character.png"
        alt="BindaasBuddy characters sitting on a tree branch"
        aria-hidden={true}
        width={1024}
        height={765}
        priority
        className={cn(
          "hidden lg:block absolute z-30 pointer-events-none object-contain transform-gpu",
          "w-[220px] sm:w-[320px] md:w-[480px] lg:w-[540px] xl:w-[600px]",
          "-bottom-2 lg:-bottom-6 xl:-bottom-10",
          "-left-6 sm:-left-[80px] md:-left-[200px] lg:-left-[280px] xl:-left-[350px]",
          "drop-shadow-[0_15px_15px_rgba(249,115,22,0.25)]",
          "[mask-image:linear-gradient(to_right,black_75%,transparent_98%)]",
          "[-webkit-mask-image:linear-gradient(to_right,black_75%,transparent_98%)]",
          "transition-opacity duration-700 ease-in-out motion-reduce:transition-none",
          mediaState === "checking" ||
            mediaState === "loading" ||
            mediaState === "playing"
            ? "opacity-100"
            : "opacity-0"
        )}
      />

      {/* 3D Character Couple Pop-Out (Static, Verified 3D Asset) */}
      <div
        className={cn(
          "block absolute -bottom-5 -left-2 sm:-bottom-6 sm:-left-4 md:-bottom-8 md:-left-8 lg:-bottom-14 lg:-left-12 xl:-bottom-16 xl:-left-16 z-20 w-[220px] sm:w-[280px] md:w-[340px] lg:w-[480px] xl:w-[520px] aspect-[3/2] origin-bottom-left pointer-events-none select-none transition-opacity duration-700 motion-reduce:transition-none",
          mediaState === "checking" ||
            mediaState === "loading" ||
            mediaState === "playing"
            ? "opacity-0"
            : "opacity-100"
        )}
        aria-hidden={
          mediaState === "checking" ||
          mediaState === "loading" ||
          mediaState === "playing"
        }
      >
        <Image
          src={standingImageSrc}
          alt="3D cartoon couple exploring the city"
          priority
          width={1536}
          height={1024}
          className="w-full h-full object-contain object-bottom drop-shadow-2xl select-none transform-gpu"
        />
      </div>
    </div>
  );
}

