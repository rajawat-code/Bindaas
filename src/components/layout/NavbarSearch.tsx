"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  MapPin,
  Sparkles,
  Users,
  Compass,
  Coffee,
  Gamepad2,
  Mountain,
  FileText,
  ArrowRight,
} from "lucide-react";
import { BUDDIES } from "@/data/buddies";
import { EXPERIENCES } from "@/data/experiences";
import { Buddy } from "@/types/buddy";
import { Experience } from "@/types/experience";
import { BuddyModal } from "@/components/home/BuddyModal";
import { ExperienceModal } from "@/components/home/ExperienceModal";
import { cn } from "@/lib/utils";

const ROTATING_TAGLINES = [
  "Find a buddy for your next adventure",
  "Discover a great place to hang out",
  "Explore Jaipur with a like-minded buddy",
] as const;

const ROTATION_INTERVAL_MS = 2500;

type SearchCategory = "buddy" | "activity" | "place" | "page";

interface SearchItem {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  title: string;
  description: string;
  meta: string;
  keywords: string[];
  href?: string;
  buddy?: Buddy;
  experience?: Experience;
  iconType?: Experience["iconType"];
}

interface ScoredSearchItem extends SearchItem {
  score: number;
}

const VERIFIED_PLACES: SearchItem[] = [
  {
    id: "place-tapri-central",
    category: "place",
    categoryLabel: "Public Venue",
    title: "Tapri Central, C-Scheme",
    description:
      "Iconic rooftop cafe opposite Central Park known for kulhad chai, sunset views, and relaxed conversations.",
    meta: "C-Scheme, Jaipur • Verified Public Venue",
    keywords: ["tapri", "chai", "rooftop", "central park", "c-scheme", "cafe", "sunset", "bun maska"],
    href: "/venues/tapri-central",
  },
  {
    id: "place-wind-view-cafe",
    category: "place",
    categoryLabel: "Public Venue",
    title: "Wind View Cafe",
    description: "Pre-approved Jaipur meetup venue preview page.",
    meta: "Jaipur • Venue Preview",
    keywords: ["wind view", "cafe", "hawa mahal", "jaipur", "meetup", "venue"],
    href: "/venues/wind-view-cafe",
  },
  {
    id: "place-masala-chowk",
    category: "place",
    categoryLabel: "Public Venue",
    title: "Masala Chowk",
    description: "Pre-approved open-air food & social meetup venue preview page.",
    meta: "Jaipur • Venue Preview",
    keywords: ["masala chowk", "street food", "ram niwas", "jaipur", "meetup", "venue"],
    href: "/venues/masala-chowk",
  },
  {
    id: "place-curious-life",
    category: "place",
    categoryLabel: "Public Venue",
    title: "Curious Life Coffee Roasters",
    description: "Pre-approved specialty coffee meetup venue preview page.",
    meta: "Jaipur • Venue Preview",
    keywords: ["curious life", "coffee", "cafe", "c-scheme", "jaipur", "venue"],
    href: "/venues/curious-life-coffee",
  },
  {
    id: "place-baradari",
    category: "place",
    categoryLabel: "Public Venue",
    title: "Baradari City Palace",
    description: "Pre-approved heritage courtyard meetup venue preview page.",
    meta: "Old City, Jaipur • Venue Preview",
    keywords: ["baradari", "city palace", "heritage", "courtyard", "jaipur", "venue"],
    href: "/venues/baradari-city-palace",
  },
  {
    id: "place-gulab-ji-chai",
    category: "place",
    categoryLabel: "Public Venue",
    title: "Gulab Ji Chai",
    description: "Pre-approved classic chai meetup spot preview page.",
    meta: "Jaipur • Venue Preview",
    keywords: ["gulab ji", "chai", "mi road", "jaipur", "tea", "venue"],
    href: "/venues/gulab-ji-chai",
  },
];

const VERIFIED_PAGES: SearchItem[] = [
  {
    id: "page-home",
    category: "page",
    categoryLabel: "Page",
    title: "BindaasBuddy Home",
    description: "Explore Jaipur companions, curated social experiences, and pilot safety highlights.",
    meta: "Homepage • /",
    keywords: ["home", "bindaasbuddy", "jaipur", "main", "explore", "safety"],
    href: "/",
  },
  {
    id: "page-experiences",
    category: "page",
    categoryLabel: "Section",
    title: "Explore Experiences",
    description: "Browse Cafe & Hangout, City Exploration, Fun & Games, and Adventure outings.",
    meta: "Homepage Section • /#experiences",
    keywords: ["experiences", "activities", "hangout", "explore", "walks", "games"],
    href: "/#experiences",
  },
  {
    id: "page-buddies",
    category: "page",
    categoryLabel: "Section",
    title: "Meet Your Next Buddy",
    description: "View public companion profiles and shared activity interests in Jaipur.",
    meta: "Homepage Section • /#buddies",
    keywords: ["buddies", "find buddies", "companions", "people", "profiles", "friends"],
    href: "/#buddies",
  },
  {
    id: "page-become-buddy",
    category: "page",
    categoryLabel: "Application",
    title: "Become a Buddy",
    description: "Apply to join the BindaasBuddy Jaipur pilot companion network.",
    meta: "Application Form • /become-a-buddy",
    keywords: ["become a buddy", "apply", "application", "onboarding", "pilot", "host", "join"],
    href: "/become-a-buddy",
  },
  {
    id: "page-conduct",
    category: "page",
    categoryLabel: "Safety & Policy",
    title: "Buddy Code of Conduct & Payout Agreement",
    description: "Platonic conduct guidelines, public venue policy, OTP safety rules, and payout terms.",
    meta: "Official Guidelines • /buddy-code-of-conduct",
    keywords: ["code of conduct", "safety", "rules", "platonic", "payout", "agreement", "policy", "otp"],
    href: "/buddy-code-of-conduct",
  },
];

const SUGGESTED_CHIPS = [
  "Cafe & Hangout",
  "Heritage",
  "Tapri Central",
  "Fitness",
  "Photography",
  "Become a Buddy",
] as const;

const CATEGORY_ORDER: { key: SearchCategory; label: string }[] = [
  { key: "buddy", label: "People & Buddies" },
  { key: "activity", label: "Activities" },
  { key: "place", label: "Public Venues in Jaipur" },
  { key: "page", label: "Pages & Guides" },
];

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const normalized = query.trim().replace(/\s+/g, " ");
  if (!normalized) return <>{text}</>;

  const terms = Array.from(
    new Set(
      normalized
        .split(" ")
        .map((t) => t.trim())
        .filter((t) => t.length > 0)
    )
  ).sort((a, b) => b.length - a.length);

  if (terms.length === 0) return <>{text}</>;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = terms.some((term) => part.toLowerCase() === term.toLowerCase());
        return isMatch ? (
          <mark
            key={idx}
            className="bg-orange-100 text-orange-900 font-bold rounded px-0.5 not-italic"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        );
      })}
    </>
  );
}

function ActivityIcon({ type }: { type?: Experience["iconType"] }) {
  switch (type) {
    case "cafe":
      return <Coffee className="w-4 h-4" />;
    case "location":
      return <Compass className="w-4 h-4" />;
    case "game":
      return <Gamepad2 className="w-4 h-4" />;
    case "adventure":
      return <Mountain className="w-4 h-4" />;
    default:
      return <Sparkles className="w-4 h-4" />;
  }
}

interface NavbarSearchProps {
  isOpen: boolean;
  onClose: () => void;
  restoreFocusTo?: HTMLElement | null;
}

export function NavbarSearch({ isOpen, onClose, restoreFocusTo }: NavbarSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [prevTaglineIndex, setPrevTaglineIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Existing detail modals reused when selecting a Buddy or Activity directly
  const [selectedBuddy, setSelectedBuddy] = useState<Buddy | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  // Build deduplicated searchable index strictly from real local data
  const searchItems = useMemo<SearchItem[]>(() => {
    const buddyItems: SearchItem[] = BUDDIES.map((buddy) => ({
      id: buddy.id,
      category: "buddy",
      categoryLabel: "Buddy Profile",
      title: buddy.name,
      description: buddy.bio || `${buddy.city || buddy.location} companion buddy`,
      meta: `${buddy.city || buddy.location} • ${(buddy.interests || buddy.hobbies).join(" • ")}`,
      keywords: [
        buddy.name,
        buddy.location,
        buddy.city || "",
        buddy.bio || "",
        ...buddy.hobbies,
        ...(buddy.interests || []),
        ...(buddy.languages || []),
        ...(buddy.badges || []),
      ],
      buddy,
    }));

    const activityItems: SearchItem[] = EXPERIENCES.map((exp) => ({
      id: exp.id,
      category: "activity",
      categoryLabel: "Activity",
      title: exp.title,
      description: exp.tagline || `${exp.location} (${exp.duration || "Flexible"})`,
      meta: `${exp.location}${exp.duration ? ` • ${exp.duration}` : ""}`,
      keywords: [
        exp.title,
        exp.category,
        exp.location,
        exp.tagline || "",
        ...(exp.highlights || []),
        ...(exp.included || []),
      ],
      experience: exp,
      iconType: exp.iconType,
    }));

    const seen = new Set<string>();
    const combined: SearchItem[] = [];
    for (const item of [...buddyItems, ...activityItems, ...VERIFIED_PLACES, ...VERIFIED_PAGES]) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, []);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Focus input & manage scroll lock on mobile when opened
  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const isMobileViewport = typeof window !== "undefined" && window.innerWidth < 768;
    const originalOverflow = document.body.style.overflow;
    if (isMobileViewport) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.clearTimeout(timer);
      if (isMobileViewport) {
        document.body.style.overflow = originalOverflow;
      }
    };
  }, [isOpen]);

  // Rotating social-discovery taglines every 2,500ms when open and query is empty
  useEffect(() => {
    if (!isOpen || query.length > 0 || prefersReducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setTaglineIndex((current) => {
        setPrevTaglineIndex(current);
        return (current + 1) % ROTATING_TAGLINES.length;
      });
    }, ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, [isOpen, query, prefersReducedMotion]);

  // Reset rotating tagline cleanly when closed or cleared
  useEffect(() => {
    if (!isOpen) {
      setTaglineIndex(0);
      setPrevTaglineIndex(null);
      setActiveIndex(-1);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    onClose();
    if (restoreFocusTo) {
      window.requestAnimationFrame(() => {
        restoreFocusTo.focus();
      });
    }
  }, [onClose, restoreFocusTo]);

  // Normalize query and compute ranked results
  const normalizedQuery = useMemo(
    () => query.trim().replace(/\s+/g, " ").toLowerCase(),
    [query]
  );

  const results = useMemo<ScoredSearchItem[]>(() => {
    if (!normalizedQuery) return [];
    const terms = normalizedQuery.split(" ").filter(Boolean);
    if (terms.length === 0) return [];

    const scored: ScoredSearchItem[] = [];
    for (const item of searchItems) {
      const titleLower = item.title.toLowerCase();
      const descLower = item.description.toLowerCase();
      const metaLower = item.meta.toLowerCase();
      const haystack = `${titleLower} ${descLower} ${metaLower} ${item.keywords.join(" ").toLowerCase()}`;

      const matchesAll = terms.every((t) => haystack.includes(t));
      if (!matchesAll) continue;

      let score = 10;
      if (titleLower === normalizedQuery) score += 100;
      else if (titleLower.startsWith(normalizedQuery)) score += 60;
      else if (titleLower.includes(normalizedQuery)) score += 40;
      else if (terms.some((t) => titleLower.includes(t))) score += 20;

      if (descLower.includes(normalizedQuery)) score += 10;
      if (item.category === "buddy" || item.category === "activity") score += 5;

      scored.push({ ...item, score });
    }

    return scored.sort((a, b) => b.score - a.score);
  }, [normalizedQuery, searchItems]);

  // Group results by category while keeping deterministic flat index order for arrow navigation
  const { groupedResults, flatResults } = useMemo(() => {
    const groups: { key: SearchCategory; label: string; items: { item: ScoredSearchItem; flatIndex: number }[] }[] = [];
    const flat: ScoredSearchItem[] = [];

    for (const cat of CATEGORY_ORDER) {
      const catItems = results.filter((r) => r.category === cat.key);
      if (catItems.length > 0) {
        const mapped = catItems.map((item) => {
          const flatIndex = flat.length;
          flat.push(item);
          return { item, flatIndex };
        });
        groups.push({ key: cat.key, label: cat.label, items: mapped });
      }
    }

    return { groupedResults: groups, flatResults: flat };
  }, [results]);

  // Reset active highlight when query results change
  useEffect(() => {
    setActiveIndex(-1);
  }, [normalizedQuery]);

  // Keep keyboard-selected row scrolled into view
  useEffect(() => {
    if (activeIndex >= 0 && optionRefs.current[activeIndex]) {
      optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const handleSelectItem = useCallback(
    (item: SearchItem) => {
      onClose();
      if (item.buddy) {
        setSelectedBuddy(item.buddy);
        return;
      }
      if (item.experience) {
        setSelectedExperience(item.experience);
        return;
      }
      if (item.href) {
        router.push(item.href);
      }
    },
    [onClose, router]
  );

  // Close on Escape globally while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      if (flatResults.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatResults.length);
    } else if (e.key === "ArrowUp") {
      if (flatResults.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatResults.length - 1 : prev - 1));
    } else if (e.key === "Enter") {
      if (flatResults.length > 0) {
        e.preventDefault();
        const target = activeIndex >= 0 ? flatResults[activeIndex] : flatResults[0];
        if (target) handleSelectItem(target);
      }
    }
  };

  const handleClear = () => {
    setQuery("");
    setTaglineIndex(0);
    setPrevTaglineIndex(null);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  // Curated idle discovery showcase (strictly real project data)
  const idleFeaturedBuddies = useMemo(() => BUDDIES.slice(0, 2), []);
  const idleFeaturedActivities = useMemo(() => EXPERIENCES, []);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center md:pt-24 md:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Search BindaasBuddy"
        >
          {/* Backdrop */}
          <div
            onClick={handleClose}
            className="fixed inset-0 bg-gray-950/45 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none animate-in fade-in"
            aria-hidden="true"
          />

          {/* Search Panel: Full-screen safe overlay on narrow mobile, refined floating popover on tablet/desktop */}
          <div
            id="navbar-global-search-panel"
            ref={panelRef}
            className={cn(
              "relative z-10 w-full bg-[#FFFDFB] flex flex-col overflow-hidden",
              "h-[100dvh] md:h-auto md:max-h-[min(78vh,640px)] md:max-w-2xl",
              "md:rounded-3xl border-b md:border border-orange-200/80 shadow-2xl",
              "pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:pt-0 md:pb-0",
              "animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none"
            )}
          >
            {/* Top Search Input Bar */}
            <div className="p-3.5 sm:p-4 border-b border-orange-100/80 bg-white flex items-center gap-2.5">
              <div className="relative flex-1 flex items-center h-12 rounded-2xl bg-[#FAF7F2] border border-orange-200/80 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition-all px-3.5 overflow-hidden">
                <Search
                  className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0 mr-2.5"
                  aria-hidden="true"
                />

                <div className="relative flex-1 h-full flex items-center min-w-0 overflow-hidden">
                  <label htmlFor="global-navbar-search-input" className="sr-only">
                    What would you like to explore in Jaipur?
                  </label>
                  <input
                    ref={inputRef}
                    id="global-navbar-search-input"
                    type="text"
                    role="combobox"
                    aria-label="What would you like to explore in Jaipur?"
                    aria-expanded={true}
                    aria-controls="global-search-listbox"
                    aria-autocomplete="list"
                    aria-activedescendant={
                      activeIndex >= 0 && flatResults[activeIndex]
                        ? `search-result-${flatResults[activeIndex].id}`
                        : undefined
                    }
                    autoComplete="off"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleInputKeyDown}
                    className="w-full h-full bg-transparent text-sm sm:text-base font-medium text-gray-900 focus:outline-none z-10 min-w-0"
                  />

                  {/* Decorative Rotating Taglines (hidden from screen readers, hidden immediately on first character) */}
                  {query.length === 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute inset-0 flex items-center overflow-hidden"
                    >
                      {prefersReducedMotion ? (
                        <span className="text-xs sm:text-sm text-gray-400 font-medium truncate">
                          {ROTATING_TAGLINES[0]}
                        </span>
                      ) : (
                        ROTATING_TAGLINES.map((tagline, idx) => {
                          const isCurrent = idx === taglineIndex;
                          const isExiting = idx === prevTaglineIndex && idx !== taglineIndex;

                          return (
                            <span
                              key={tagline}
                              className={cn(
                                "absolute inset-x-0 text-xs sm:text-sm text-gray-400 font-medium truncate",
                                isCurrent &&
                                  "opacity-100 translate-y-0 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                                isExiting &&
                                  "opacity-0 -translate-y-3 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                                !isCurrent &&
                                  !isExiting &&
                                  "opacity-0 translate-y-3 transition-none"
                              )}
                            >
                              {tagline}
                            </span>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>

                {/* Clear Query Button */}
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search query"
                    className="ml-1.5 w-8 h-8 rounded-full bg-orange-100/80 hover:bg-orange-200 text-orange-800 flex items-center justify-center flex-shrink-0 transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Close Panel Button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="w-11 h-11 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 text-gray-600 hover:text-gray-900 flex items-center justify-center flex-shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Accessible Announcement */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {normalizedQuery
                ? flatResults.length === 0
                  ? `No results found for ${query.trim()}`
                  : `${flatResults.length} result${flatResults.length === 1 ? "" : "s"} found for ${query.trim()}`
                : "Search ready. Type to explore buddies, activities, public venues, or pages."}
            </div>

            {/* Scrollable Body */}
            <div
              id="global-search-listbox"
              role="listbox"
              aria-label="Search results"
              className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-5"
            >
              {/* 1. IDLE STATE (No Query Typed) */}
              {!normalizedQuery && (
                <div className="space-y-5 animate-in fade-in duration-150 motion-reduce:animate-none">
                  {/* Popular Social Discovery Chips */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                      <span>Popular Explorations in Jaipur</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTED_CHIPS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => {
                            setQuery(chip);
                            inputRef.current?.focus();
                          }}
                          className="px-3.5 py-2 rounded-full bg-white hover:bg-orange-50 border border-orange-200/80 hover:border-orange-300 text-xs font-semibold text-gray-700 hover:text-orange-700 transition-colors active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Activity Discovery */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                      Explore Social Activities
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {idleFeaturedActivities.map((exp) => (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            setSelectedExperience(exp);
                          }}
                          className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-orange-50/70 border border-orange-100 hover:border-orange-300 text-left transition-all group focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <div className="w-10 h-10 rounded-xl bg-orange-100/80 text-orange-600 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                            <ActivityIcon type={exp.iconType} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-gray-900 truncate group-hover:text-orange-700">
                              {exp.title}
                            </p>
                            <p className="text-xs text-gray-500 truncate">{exp.location}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Featured Public Buddies (Actual Local Data) */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-orange-500" />
                      <span>Sample Jaipur Companion Buddies</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {idleFeaturedBuddies.map((buddy) => (
                        <button
                          key={buddy.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            setSelectedBuddy(buddy);
                          }}
                          className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-orange-50/70 border border-orange-100 hover:border-orange-300 text-left transition-all group focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 border border-orange-100">
                            <Image
                              src={buddy.image}
                              alt={buddy.name}
                              fill
                              sizes="44px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-gray-900 truncate group-hover:text-orange-700">
                              {buddy.name}, {buddy.age}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {(buddy.interests || buddy.hobbies).join(" • ")}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. NO-RESULTS STATE */}
              {normalizedQuery && flatResults.length === 0 && (
                <div className="py-10 px-4 text-center space-y-3 animate-in fade-in duration-150 motion-reduce:animate-none">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-500 flex items-center justify-center mx-auto">
                    <Search className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-bold text-gray-900">
                      No matches for &ldquo;{query.trim()}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                      Try searching for Jaipur buddies, cafe hangouts, heritage walks, Tapri Central, or Become a Buddy.
                    </p>
                  </div>
                  <div className="pt-2 flex flex-wrap justify-center gap-2">
                    {SUGGESTED_CHIPS.slice(0, 4).map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          setQuery(chip);
                          inputRef.current?.focus();
                        }}
                        className="px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 border border-orange-200 text-xs font-semibold text-orange-800 transition-colors"
                      >
                        Try &ldquo;{chip}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. LIVE SEARCH RESULTS */}
              {normalizedQuery && flatResults.length > 0 && (
                <div className="space-y-5 animate-in fade-in duration-150 motion-reduce:animate-none">
                  <div className="flex items-center justify-between text-xs text-gray-500 px-1">
                    <span>
                      Showing <strong className="text-gray-900">{flatResults.length}</strong>{" "}
                      {flatResults.length === 1 ? "result" : "results"}
                    </span>
                    <span className="hidden sm:inline text-[11px] text-gray-400">
                      Use ↑ ↓ and Enter to open
                    </span>
                  </div>

                  {groupedResults.map((group) => (
                    <div key={group.key} className="space-y-2">
                      <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-500 px-1">
                        {group.label}
                      </h3>
                      <div className="space-y-1.5">
                        {group.items.map(({ item, flatIndex }) => {
                          const isActive = activeIndex === flatIndex;

                          return (
                            <button
                              key={item.id}
                              id={`search-result-${item.id}`}
                              ref={(el) => {
                                optionRefs.current[flatIndex] = el;
                              }}
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              onClick={() => handleSelectItem(item)}
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              className={cn(
                                "w-full flex items-start gap-3.5 p-3 rounded-2xl border text-left transition-all duration-150 focus:outline-none",
                                isActive
                                  ? "bg-orange-50/90 border-orange-400 shadow-sm"
                                  : "bg-white border-orange-100/70 hover:bg-orange-50/50 hover:border-orange-200"
                              )}
                            >
                              {/* Leading Visual (Avatar for Buddy, Icon for Activity/Place/Page) */}
                              {item.buddy ? (
                                <div className="relative w-12 h-12 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0 border border-orange-100">
                                  <Image
                                    src={item.buddy.image}
                                    alt={item.buddy.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                  />
                                </div>
                              ) : (
                                <div
                                  className={cn(
                                    "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors",
                                    isActive
                                      ? "bg-orange-500 text-white"
                                      : "bg-orange-100/70 text-orange-600"
                                  )}
                                >
                                  {item.category === "activity" && (
                                    <ActivityIcon type={item.iconType} />
                                  )}
                                  {item.category === "place" && <MapPin className="w-4 h-4" />}
                                  {item.category === "page" && <FileText className="w-4 h-4" />}
                                </div>
                              )}

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-sm font-bold text-gray-900 truncate">
                                    <HighlightMatch text={item.title} query={query} />
                                    {item.buddy?.age ? (
                                      <span className="font-semibold text-gray-500">
                                        , {item.buddy.age}
                                      </span>
                                    ) : null}
                                  </p>
                                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-100/80 text-orange-800 flex-shrink-0">
                                    {item.categoryLabel}
                                  </span>
                                </div>

                                <p className="text-xs text-gray-600 line-clamp-2 mt-0.5 leading-relaxed">
                                  <HighlightMatch text={item.description} query={query} />
                                </p>

                                <p className="text-[11px] font-medium text-gray-400 truncate mt-1">
                                  <HighlightMatch text={item.meta} query={query} />
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Subtle Safe-Social Footer Hint */}
            <div className="px-4 py-2.5 border-t border-orange-100/70 bg-[#FAF7F2] flex items-center justify-between text-[11px] text-gray-500">
              <span>Platonic social discovery &bull; Jaipur Pilot</span>
              <span className="hidden sm:inline">Esc to close</span>
            </div>
          </div>
        </div>
      )}

      {/* Existing Profile & Experience Modals (when selected from global search) */}
      <BuddyModal buddy={selectedBuddy} onClose={() => setSelectedBuddy(null)} />
      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </>
  );
}
