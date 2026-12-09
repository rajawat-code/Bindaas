"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import {
  X,
  Star,
  ShieldCheck,
  Heart,
  Share2,
  MapPin,
  Languages,
  Compass,
  User,
  ArrowRight,
  Check,
} from "lucide-react";
import { Buddy } from "@/types/buddy";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface BuddyModalProps {
  buddy: Buddy | null;
  onClose: () => void;
}

type ShareStatus =
  | { state: "idle"; message: "" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

type ModalMotionState = "entering" | "open" | "closing";

const EXIT_FALLBACK_MS = 220;

export function BuddyModal({ buddy, onClose }: BuddyModalProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [interestsExpanded, setInterestsExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [motionState, setMotionState] = useState<ModalMotionState>("entering");
  const [shareStatus, setShareStatus] = useState<ShareStatus>({
    state: "idle",
    message: "",
  });

  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shareTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openRafRef = useRef<{ outer: number | null; inner: number | null }>({
    outer: null,
    inner: null,
  });
  const isClosingRef = useRef(false);
  const hasCalledOnCloseRef = useRef(false);
  const motionStateRef = useRef<ModalMotionState>("entering");
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    motionStateRef.current = motionState;
  }, [motionState]);

  const finishClose = useCallback(() => {
    if (hasCalledOnCloseRef.current) return;
    hasCalledOnCloseRef.current = true;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    onCloseRef.current();
  }, []);

  const requestClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (openRafRef.current.outer !== null) {
      window.cancelAnimationFrame(openRafRef.current.outer);
      openRafRef.current.outer = null;
    }
    if (openRafRef.current.inner !== null) {
      window.cancelAnimationFrame(openRafRef.current.inner);
      openRafRef.current.inner = null;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || motionStateRef.current === "entering") {
      finishClose();
      return;
    }

    setMotionState("closing");
    closeTimerRef.current = window.setTimeout(finishClose, EXIT_FALLBACK_MS);
  }, [finishClose]);

  const requestCloseRef = useRef(requestClose);
  useEffect(() => {
    requestCloseRef.current = requestClose;
  }, [requestClose]);

  const buddyId = buddy?.id ?? null;

  // Reset modal-local UI state and run entrance transition whenever buddy opens/changes
  useEffect(() => {
    isClosingRef.current = false;
    hasCalledOnCloseRef.current = false;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setIsFavorited(false);
    setInterestsExpanded(false);
    setImgError(false);
    setShareStatus({ state: "idle", message: "" });
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
      shareTimerRef.current = null;
    }

    if (!buddyId) {
      motionStateRef.current = "entering";
      setMotionState("entering");
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      motionStateRef.current = "open";
      setMotionState("open");
      return;
    }

    const rafHandles = openRafRef.current;

    motionStateRef.current = "entering";
    setMotionState("entering");
    rafHandles.outer = window.requestAnimationFrame(() => {
      rafHandles.outer = null;
      rafHandles.inner = window.requestAnimationFrame(() => {
        rafHandles.inner = null;
        if (!isClosingRef.current) {
          motionStateRef.current = "open";
          setMotionState("open");
        }
      });
    });

    return () => {
      if (rafHandles.outer !== null) {
        window.cancelAnimationFrame(rafHandles.outer);
        rafHandles.outer = null;
      }
      if (rafHandles.inner !== null) {
        window.cancelAnimationFrame(rafHandles.inner);
        rafHandles.inner = null;
      }
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [buddyId]);

  // Helper to collect currently visible focusable elements inside the modal
  const getVisibleFocusableElements = useCallback((): HTMLElement[] => {
    const root = dialogRef.current;
    if (!root) return [];
    const candidates = root.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    return Array.from(candidates).filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    );
  }, []);

  // Body scroll lock, Escape-to-close, focus entry, focus trap, and focus restoration
  useEffect(() => {
    if (!buddy) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      const focusables = getVisibleFocusableElements();
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        dialogRef.current?.focus();
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestCloseRef.current();
        return;
      }

      if (e.key === "Tab") {
        const focusables = getVisibleFocusableElements();
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !dialogRef.current?.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !dialogRef.current?.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
        shareTimerRef.current = null;
      }
      const prev = previousFocusRef.current;
      if (prev && prev.isConnected) {
        window.requestAnimationFrame(() => prev.focus());
      }
    };
  }, [buddy, getVisibleFocusableElements]);

  const interestsList = useMemo(() => {
    if (!buddy) return [];
    const source =
      buddy.interests && buddy.interests.length > 0
        ? buddy.interests
        : buddy.hobbies || [];
    return Array.from(new Set(source.filter((item) => item.trim().length > 0)));
  }, [buddy]);

  if (!buddy) return null;

  const isVerified = Boolean(buddy.badges?.includes("Verified Buddy"));
  const displayCity = buddy.city || buddy.location;
  const firstName = buddy.name.trim().split(/\s+/)[0] || buddy.name;
  const hasMoreInterests = interestsList.length > 3;
  const visibleInterests = interestsExpanded
    ? interestsList
    : interestsList.slice(0, 3);

  // Real-data highlight cards only (no fabricated profession/education fields)
  const highlightCards: {
    id: string;
    label: string;
    value: string;
    icon: React.ReactNode;
  }[] = [];

  if (buddy.languages && buddy.languages.length > 0) {
    highlightCards.push({
      id: "languages",
      label: "Languages",
      value: buddy.languages.join(", "),
      icon: <Languages className="w-4 h-4 text-orange-600 flex-shrink-0" aria-hidden="true" />,
    });
  }

  if (typeof buddy.rating === "number") {
    highlightCards.push({
      id: "rating",
      label: "Rating",
      value: `${buddy.rating.toFixed(1)} (${buddy.reviewCount} reviews)`,
      icon: <Star className="w-4 h-4 text-orange-600 fill-orange-500 flex-shrink-0" aria-hidden="true" />,
    });
  }

  if (typeof buddy.experienceCount === "number") {
    highlightCards.push({
      id: "experiences",
      label: "Experiences",
      value: `${buddy.experienceCount} Hosted`,
      icon: <Compass className="w-4 h-4 text-orange-600 flex-shrink-0" aria-hidden="true" />,
    });
  }

  const isClosing = motionState === "closing";
  const isVisible = motionState === "open";

  const handleToggleFavorite = () => {
    if (isClosing) return;
    const nextState = !isFavorited;
    setIsFavorited(nextState);
    trackEvent({
      name: nextState ? "buddy_favorited" : "buddy_unfavorited",
      properties: { id: buddy.id, name: buddy.name },
    });
  };

  const scheduleShareReset = () => {
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
    }
    shareTimerRef.current = window.setTimeout(() => {
      setShareStatus({ state: "idle", message: "" });
      shareTimerRef.current = null;
    }, 2500);
  };

  const handleShare = async () => {
    if (isClosing || typeof window === "undefined") return;
    const shareTitle = `${buddy.name} on BindaasBuddy`;
    const shareText = displayCity
      ? `Meet ${buddy.name} (${displayCity}) on BindaasBuddy.`
      : `Meet ${buddy.name} on BindaasBuddy.`;

    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({
          title: shareTitle,
          text: shareText,
        });
        setShareStatus({ state: "success", message: "Shared successfully" });
        scheduleShareReset();
        return;
      }

      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setShareStatus({ state: "success", message: "Profile details copied" });
        scheduleShareReset();
        return;
      }

      setShareStatus({ state: "error", message: "Sharing is unavailable in this browser" });
      scheduleShareReset();
    } catch (err) {
      // Ignore user-cancelled native share sheets
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(shareText);
          setShareStatus({ state: "success", message: "Profile details copied" });
          scheduleShareReset();
          return;
        } catch {
          // Fall through to error message below
        }
      }
      setShareStatus({ state: "error", message: "Sharing is unavailable right now" });
      scheduleShareReset();
    }
  };

  const handleConnect = () => {
    if (isClosing) return;
    alert(`Prototype demonstration: Messaging ${buddy.name} will be connected in future releases.`);
  };

  const handleDialogTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (
      isClosingRef.current &&
      e.target === dialogRef.current &&
      (e.propertyName === "opacity" || e.propertyName === "transform")
    ) {
      finishClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="buddy-modal-title"
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6",
        isClosing && "pointer-events-none"
      )}
      onClick={requestClose}
    >
      {/* Backdrop layer with independent enter/exit fade */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity motion-reduce:transition-none",
          isVisible
            ? "opacity-100 duration-200 ease-out"
            : "opacity-0 duration-[170ms] ease-in"
        )}
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        onTransitionEnd={handleDialogTransitionEnd}
        className={cn(
          "relative z-10 w-full h-[100dvh] sm:h-auto sm:max-h-[90dvh] md:max-w-3xl lg:max-w-4xl bg-white sm:rounded-3xl shadow-2xl border-0 sm:border sm:border-orange-100 overflow-hidden flex flex-col focus:outline-none transform-gpu transition-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none",
          isVisible
            ? "opacity-100 translate-y-0 scale-100 duration-[240ms] ease-out"
            : "opacity-0 translate-y-4 md:translate-y-2.5 scale-100 md:scale-[0.98] duration-200 ease-in"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scroll container on mobile; transparent layout grid on md+ */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain md:overflow-hidden flex flex-col md:grid md:grid-cols-12">
          {/* LEFT COLUMN (Desktop ~42%) / TOP PORTRAIT (Mobile) */}
          <div className="md:col-span-5 md:h-full md:flex md:flex-col p-4 pb-0 sm:p-5 sm:pb-0 md:p-5 md:pr-0 flex-shrink-0">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] md:aspect-auto md:flex-1 md:min-h-[460px] rounded-2xl overflow-hidden bg-orange-50 border border-orange-100">
              {buddy.image && !imgError ? (
                <Image
                  src={buddy.image}
                  alt={buddy.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  onError={() => setImgError(true)}
                  className="object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-orange-50 text-orange-600 text-4xl font-black select-none">
                  {firstName.charAt(0).toUpperCase()}
                </div>
              )}

              {/* Subtle bottom edge contrast scrim for badge legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent pointer-events-none"
              />

              {/* Top-Left: Online Badge (existing green/emerald treatment, hidden if offline) */}
              {buddy.isOnline && (
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-emerald-100 flex items-center gap-1.5 z-10">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                  <span className="text-xs font-bold text-gray-800">Online</span>
                </div>
              )}

              {/* Top-Right (Mobile Only): Close Button */}
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close buddy profile"
                className="md:hidden absolute top-3 right-3 z-20 w-10 h-10 min-w-[44px] min-h-[44px] rounded-full bg-white/95 backdrop-blur-md text-gray-700 hover:text-gray-900 hover:bg-white flex items-center justify-center shadow-md border border-orange-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Bottom-Left: Verified Buddy Badge (approved orange treatment, hidden if not verified) */}
              {isVerified && (
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-orange-200 flex items-center gap-1.5 z-10">
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-orange-800">Verified Buddy</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (Desktop ~58%) / STACKED BODY (Mobile) */}
          <div className="md:col-span-7 md:h-full md:max-h-[90dvh] flex flex-col min-w-0 md:overflow-hidden">
            {/* Scrollable Profile Details */}
            <div className="flex-1 md:overflow-y-auto md:overscroll-contain p-5 sm:p-6 space-y-5 min-w-0">
              {/* Header: Name + Checkmark, Age • City, and Heart / Share / Desktop Close */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3
                      id="buddy-modal-title"
                      className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight break-words"
                    >
                      {buddy.name}
                    </h3>
                    {isVerified && (
                      <ShieldCheck
                        className="w-5 h-5 text-orange-600 flex-shrink-0"
                        aria-label="Verified Buddy"
                      />
                    )}
                  </div>

                  <p className="mt-1 text-sm font-medium text-gray-600 flex items-center gap-1.5 flex-wrap">
                    <span>{buddy.age}</span>
                    {displayCity && (
                      <>
                        <span aria-hidden="true">&bull;</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" aria-hidden="true" />
                          <span>{displayCity}</span>
                        </span>
                      </>
                    )}
                  </p>
                </div>

                {/* Circular Action Row: Heart, Share, and Desktop Close */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleFavorite}
                    aria-pressed={isFavorited}
                    aria-label={
                      isFavorited
                        ? `Remove ${buddy.name} from favorites`
                        : `Add ${buddy.name} to favorites`
                    }
                    className={cn(
                      "w-10 h-10 rounded-full border flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-95",
                      isFavorited
                        ? "bg-orange-50 border-orange-200 text-orange-600"
                        : "bg-white border-gray-200 text-gray-600 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600"
                    )}
                  >
                    <Heart
                      className={cn("w-4 h-4", isFavorited && "fill-orange-500 text-orange-600")}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label={`Share ${buddy.name}'s profile`}
                    className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-95"
                  >
                    {shareStatus.state === "success" ? (
                      <Check className="w-4 h-4 text-orange-600" aria-hidden="true" />
                    ) : (
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  {/* Desktop Close Button cleanly aligned in top-right header row */}
                  <button
                    type="button"
                    onClick={requestClose}
                    aria-label="Close buddy profile"
                    className="hidden md:flex w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-orange-50 hover:border-orange-200 hover:text-gray-900 items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-95"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Accessible Share Status Feedback */}
              <div aria-live="polite" className={shareStatus.state === "idle" ? "sr-only" : "-mt-2"}>
                {shareStatus.state !== "idle" && (
                  <p
                    className={cn(
                      "text-xs font-semibold px-3 py-1 rounded-full inline-block border",
                      shareStatus.state === "success"
                        ? "bg-orange-50 border-orange-100 text-orange-700"
                        : "bg-red-50 border-red-200 text-red-700"
                    )}
                  >
                    {shareStatus.message}
                  </p>
                )}
              </div>

              {/* Three Real-Data Highlight Cards (stacked on mobile, up to 3 columns on md+) */}
              {highlightCards.length > 0 && (
                <div
                  className={cn(
                    "grid grid-cols-1 gap-2.5",
                    highlightCards.length === 3 && "md:grid-cols-3",
                    highlightCards.length === 2 && "md:grid-cols-2",
                    highlightCards.length === 1 && "md:grid-cols-1"
                  )}
                >
                  {highlightCards.map((card) => (
                    <div
                      key={card.id}
                      className="bg-orange-50 border border-orange-100 rounded-2xl p-3 flex items-center gap-3 md:flex-col md:items-start md:gap-1.5 min-w-0"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white border border-orange-100 flex items-center justify-center flex-shrink-0">
                        {card.icon}
                      </div>
                      <div className="min-w-0 flex-1 w-full">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                          {card.label}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-gray-900 break-words leading-snug mt-0.5">
                          {card.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Interests Section (max 3 initially + inline View More / View Less when > 3) */}
              {interestsList.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                      Interests
                    </h4>
                    {hasMoreInterests && (
                      <button
                        type="button"
                        onClick={() => !isClosing && setInterestsExpanded((prev) => !prev)}
                        aria-expanded={interestsExpanded}
                        className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md px-1.5 py-0.5"
                      >
                        <span>{interestsExpanded ? "View Less" : "View More"}</span>
                        {!interestsExpanded && (
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {visibleInterests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-gray-900 text-xs font-semibold break-words max-w-full"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* About Me Section (rendered only if bio exists) */}
              {buddy.bio && buddy.bio.trim().length > 0 && (
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-orange-600 flex-shrink-0" aria-hidden="true" />
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                      About Me
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed break-words">
                    {buddy.bio}
                  </p>
                </div>
              )}
            </div>

            {/* Single Responsive Connect CTA (Sticky bottom bar on mobile, pinned footer on desktop) */}
            <div className="sticky bottom-0 z-10 md:static shrink-0 bg-white border-t border-gray-100 px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-6 md:py-4 shadow-[0_-4px_16px_rgba(0,0,0,0.04)] md:shadow-none">
              <button
                type="button"
                onClick={handleConnect}
                className="w-full py-3.5 px-6 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                <span>Connect with {firstName}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
