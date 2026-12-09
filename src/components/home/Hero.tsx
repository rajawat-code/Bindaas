"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "@/components/shared/Container";
import { SearchBar } from "@/components/home/SearchBar";
import { HeroCardMedia } from "@/components/HeroCardMedia";
import { MapPin, Camera } from "lucide-react";
import { cn } from "@/lib/utils";

interface Landmark {
  id: string;
  name: string;
  subtitle: string;
  src: string;
  alt: string;
  credit: string;
}

const JAIPUR_LANDMARKS: Landmark[] = [
  {
    id: "hawa-mahal",
    name: "Jaipur, Rajasthan",
    subtitle: "Hawa Mahal (Palace of Winds)",
    src: "/images/hero/hawa-mahal.jpg",
    alt: "Historic pink architecture of Hawa Mahal in Jaipur, Rajasthan",
    credit: "Wikimedia Commons",
  },
  {
    id: "amer-fort",
    name: "Amer, Jaipur",
    subtitle: "Amer Fort & Maota Lake",
    src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
    alt: "Grand hilltop Amer Fort in Jaipur reflected in lake waters",
    credit: "Jaipur Heritage Collection",
  },
  {
    id: "jal-mahal",
    name: "Jaipur, Rajasthan",
    subtitle: "Jal Mahal (Water Palace)",
    src: "https://images.unsplash.com/photo-1603288967915-a6e3ce03206c?auto=format&fit=crop&w=1200&q=80",
    alt: "Scenic floating Jal Mahal palace in Man Sagar lake at twilight",
    credit: "Jaipur Heritage Collection",
  },
  {
    id: "nahargarh",
    name: "Aravalli Hills, Jaipur",
    subtitle: "Nahargarh Fort & Sunset View",
    src: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunset over Jaipur city as seen from historic Nahargarh Fort battlements",
    credit: "Jaipur Heritage Collection",
  },
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mediaQuery.matches) return;
    }

    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % JAIPUR_LANDMARKS.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentLandmark = JAIPUR_LANDMARKS[currentIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#FAF8F5] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20">

      {/* Background Decor Elements */}
      <div className="absolute top-0 right-0 w-[55%] h-full pointer-events-none hidden lg:block overflow-hidden">
        <div className="absolute -top-24 right-10 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-48 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl" />
      </div>

      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">

          {/* Left Column: Headings & Intro */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center pt-2 sm:pt-4 relative z-40">

            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200/60 w-fit mb-4 sm:mb-5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-xs font-bold tracking-wider text-orange-900 uppercase">
                YOUR CITY, YOUR PEOPLE
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl xs:text-4xl sm:text-5xl xl:text-6xl font-black text-gray-950 tracking-tight leading-[1.15] break-words">
              <span>
                Don&apos;t explore{" "}
                <span className="relative inline-block whitespace-nowrap">
                  alone.
                  <Image
                    src="/images/branch-character.png"
                    alt="BindaasBuddy characters"
                    aria-hidden={true}
                    width={600}
                    height={450}
                    priority
                    className="block lg:hidden absolute z-30 pointer-events-none object-contain w-[170px] sm:w-[210px] -right-[70px] sm:-right-[90px] -top-1 sm:-top-2 drop-shadow-[0_15px_15px_rgba(249,115,22,0.25)]"
                  />
                </span>
              </span>
              <br />
              <span>Find your </span>
              <span className="text-orange-500 relative inline-block whitespace-nowrap">
                Bindaas Buddy!
                <svg
                  className="absolute -bottom-2 left-0 w-full text-orange-400/70"
                  viewBox="0 0 280 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11C60 3 190 2 277 10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-600 font-normal max-w-xl leading-relaxed">
              Discover amazing people and experiences around your city.
            </p>

            {/* Floating Search Bar Integration with Elevated Stacking Context */}
            <div className="mt-7 sm:mt-10 max-w-2xl relative z-50">
              <SearchBar />
            </div>

          </div>

          {/* Right Column: Hero Visual & 2D Pop-Out Couple */}
          <div className="lg:col-span-5 xl:col-span-5 relative mt-4 lg:mt-0">
            {/* Parent Wrapper: Retains position: relative without overflow-hidden */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="group relative mx-auto max-w-md lg:max-w-none"
            >

              {/* Destination Background Frame with Dynamic 4-Second Crossfade Gallery */}
              <div
                className="relative aspect-[4/3] sm:aspect-[14/11] lg:aspect-[5/4] rounded-3xl shadow-2xl shadow-orange-950/15 border-4 border-white z-10 select-none"
              >
                {/* Modular Hero Card Media Layer: Handles session-based intro video, branch character, and pop-out character */}
                <HeroCardMedia
                  videoSrc="/intro-video.mp4"
                  fallbackMedia={
                    <>
                      {/* Layered Crossfading Landmark Images (600ms transition, zero layout shift) */}
                      {JAIPUR_LANDMARKS.map((landmark, idx) => {
                        const isActive = idx === currentIndex;
                        const imgSrc = failedImages[landmark.id]
                          ? "/images/hero/hawa-mahal.jpg"
                          : landmark.src;

                        return (
                          <div
                            key={landmark.id}
                            className={cn(
                              "absolute inset-0 transition-opacity duration-[600ms] ease-in-out",
                              isActive ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"
                            )}
                          >
                            <Image
                              src={imgSrc}
                              alt={landmark.alt}
                              fill
                              priority={idx === 0}
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                              onError={() => {
                                setFailedImages((prev) => ({ ...prev, [landmark.id]: true }));
                              }}
                              className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>
                        );
                      })}

                      {/* Soft warm gradient overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:hidden z-[2] pointer-events-none" />
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-950/10 via-transparent to-transparent z-[2] pointer-events-none" />
                    </>
                  }
                />

                {/* Bottom-Right Landmark Progress Dots */}
                <div className="absolute bottom-3 right-4 z-10 hidden sm:flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
                  <Camera className="w-3 h-3 text-white/80 mr-0.5" />
                  {JAIPUR_LANDMARKS.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`View landmark ${idx + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentIndex(idx);
                      }}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        idx === currentIndex
                          ? "w-4 bg-orange-400"
                          : "w-1.5 bg-white/50 hover:bg-white/90"
                      )}
                    />
                  ))}
                </div>

              </div>

              {/* Top-Left Location & Attribution Badge (Synchronized with current landmark, elevated z-30 above mascot) */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 bg-white/95 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-md border border-white/60 flex items-center gap-2 z-30 transition-all duration-300 pointer-events-auto">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-orange-500 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                  <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="min-w-0 pr-1">
                  <p className="text-[11px] sm:text-xs font-bold text-gray-900 leading-tight truncate">
                    {currentLandmark.name}
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-gray-500 font-medium leading-tight truncate">
                    {currentLandmark.subtitle}
                  </p>
                </div>
              </div>

              {/* Top-Right Badge: Active Buddies (Elevated z-30 above mascot) */}
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-white/60 flex items-center gap-2 z-30 pointer-events-auto">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-semibold text-gray-800">120+ Buddies Active</span>
              </div>

              {/* Decorative Subtle Shadow Blob underneath */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-orange-300/30 rounded-full blur-2xl -z-10" />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
