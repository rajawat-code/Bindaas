"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Compass,
  Sparkles,
  MapPin,
  Users,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils";

interface Venue {
  id: string;
  name: string;
  category: ("coffee" | "street-food" | "rooftop")[];
  price: number;
  rating: number;
  vibe: string;
  location: string;
  image: string;
  buddies: { name: string; avatar: string }[];
  buddySummary: string;
}

const VENUES: Venue[] = [
  {
    id: "tapri-central",
    name: "Tapri Central",
    category: ["coffee", "rooftop"],
    price: 350,
    rating: 4.8,
    vibe: "Great for Co-working",
    location: "C-Scheme, Jaipur",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    buddies: [
      { name: "Priya", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" },
      { name: "Rohan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" },
      { name: "Ananya", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" },
    ],
    buddySummary: "Priya, Rohan +2 active",
  },
  {
    id: "wind-view-cafe",
    name: "Wind View Cafe",
    category: ["coffee", "rooftop"],
    price: 450,
    rating: 4.9,
    vibe: "Direct Hawa Mahal View",
    location: "Badi Choupad, Old City",
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80",
    buddies: [
      { name: "Ananya", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" },
      { name: "Priya", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" },
    ],
    buddySummary: "Ananya & Priya love this",
  },
  {
    id: "masala-chowk",
    name: "Masala Chowk",
    category: ["street-food"],
    price: 250,
    rating: 4.7,
    vibe: "All-in-One Street Delights",
    location: "Ram Niwas Garden",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    buddies: [
      { name: "Rohan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" },
      { name: "Arjun", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
    ],
    buddySummary: "Rohan, Arjun +4 active",
  },
  {
    id: "curious-life-coffee",
    name: "Curious Life Coffee Roasters",
    category: ["coffee"],
    price: 550,
    rating: 4.9,
    vibe: "Artisanal Pour-Overs",
    location: "C-Scheme, Sarojini Marg",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    buddies: [
      { name: "Priya", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" },
      { name: "Arjun", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
    ],
    buddySummary: "Priya, Arjun +1 active",
  },
  {
    id: "baradari-city-palace",
    name: "Baradari at City Palace",
    category: ["rooftop"],
    price: 850,
    rating: 4.8,
    vibe: "Royal Courtyard Ambiance",
    location: "Jaleb Chowk, City Palace",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    buddies: [
      { name: "Ananya", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" },
      { name: "Rohan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" },
    ],
    buddySummary: "Ananya, Rohan +2 active",
  },
  {
    id: "gulab-ji-chai",
    name: "Gulab Ji Chai Wale",
    category: ["street-food", "coffee"],
    price: 150,
    rating: 4.8,
    vibe: "Historic Masala Chai & Maska",
    location: "MI Road, Jaipur",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    buddies: [
      { name: "Arjun", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
      { name: "Priya", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" },
      { name: "Rohan", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" },
    ],
    buddySummary: "Arjun, Priya +5 active",
  },
];

type FilterType = "all" | "coffee" | "street-food" | "rooftop" | "under-500";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "coffee", label: "☕ Coffee" },
  { id: "street-food", label: "🍔 Street Food" },
  { id: "rooftop", label: "🌇 Rooftop" },
  { id: "under-500", label: "💸 Under ₹500" },
];

export default function NotFound() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredVenues = VENUES.filter((venue) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "under-500") return venue.price <= 500;
    return venue.category.includes(activeFilter as "coffee" | "street-food" | "rooftop");
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 sm:py-16 px-4">
      <Container size="wide" className="max-w-6xl mx-auto">
        
        {/* ========================================================================= */}
        {/* A. GLASSMORPHISM HERO BANNER                                              */}
        {/* ========================================================================= */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-orange-100/90 via-amber-50/90 to-orange-100/80 border border-orange-200/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-10 shadow-sm backdrop-blur-md">
          {/* Subtle warm ambient blobs */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-300/20 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 left-1/3 w-48 h-48 bg-amber-200/30 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Left Column */}
            <div className="text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-200/60 border border-orange-300/50 text-orange-950 text-[11px] font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                <span>Jaipur Curated Discovery</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Top Cafes &amp; Hangouts in Jaipur
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-gray-600 font-normal max-w-lg leading-relaxed">
                Discover the best spots handpicked by local buddies. Meet fellow travelers and locals over coffee, street delicacies, and sunset views.
              </p>
            </div>

            {/* Right Column: 3D Couple Cartoon Asset */}
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 flex-shrink-0 flex items-center justify-center">
              <Image
                src="/images/assets/3d-couple.png"
                alt="3D cartoon couple discovering Jaipur"
                fill
                sizes="(max-width: 640px) 160px, (max-width: 1024px) 192px, 224px"
                priority
                className="object-contain drop-shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* B. FUNCTIONAL FILTER PILLS ROW                                            */}
        {/* ========================================================================= */}
        <div className="mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                    isActive
                      ? "bg-orange-500 text-white font-bold shadow-sm shadow-orange-500/30"
                      : "bg-white text-gray-700 border border-gray-200/80 hover:bg-orange-50/50 hover:border-orange-200/80 hover:text-orange-950"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* C. FULL-BLEED VENUE GRID                                                  */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredVenues.map((venue) => {
            const imgSrc = failedImages[venue.id] ? "/images/city-exploration.jpg" : venue.image;
            return (
              <Link
                key={venue.id}
                href={`/venues/${venue.id}`}
                className="group relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-gray-900 hover:-translate-y-1 block cursor-pointer"
              >
                {/* Full-Bleed Venue Image */}
                <Image
                  src={imgSrc}
                  alt={venue.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  onError={() => setFailedImages((prev) => ({ ...prev, [venue.id]: true }))}
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle Dark Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5 pointer-events-none" />

                {/* Top Badge: Pricing */}
                <div className="absolute top-3.5 right-3.5 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold border border-white/20 shadow-sm">
                    ₹{venue.price} avg / person
                  </span>
                </div>

                {/* Frosted Glass Overlay Container at Bottom */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 z-10 bg-white/90 backdrop-blur-md rounded-xl p-3.5 sm:p-4 border border-white/60 shadow-lg flex flex-col gap-2">
                  {/* Row 1: Venue Name & Rating */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-gray-900 truncate">
                      {venue.name}
                    </h3>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60 flex-shrink-0">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      <span className="text-xs font-bold text-gray-900">{venue.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Row 2: Vibe Tag & Location */}
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-orange-50 text-orange-700 font-semibold text-[11px] border border-orange-200/50 truncate">
                      {venue.vibe}
                    </span>
                    <span className="text-gray-500 text-[11px] truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gray-400 flex-shrink-0" />
                      {venue.location}
                    </span>
                  </div>

                  {/* Row 3: Overlapping Buddy Avatars */}
                  <div className="flex items-center gap-2 pt-1 border-t border-gray-100">
                    <div className="flex -space-x-1.5 overflow-hidden py-0.5 flex-shrink-0">
                      {venue.buddies.map((buddy, bIdx) => (
                        <div
                          key={bIdx}
                          className="relative w-6 h-6 rounded-full ring-2 ring-white overflow-hidden bg-gray-200"
                          title={buddy.name}
                        >
                          <Image
                            src={buddy.avatar}
                            alt={buddy.name}
                            fill
                            sizes="24px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-gray-600 truncate">
                      {venue.buddySummary}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Empty state fallback */}
        {filteredVenues.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-orange-100 p-8 mb-16">
            <p className="text-sm font-semibold text-gray-600">No spots found matching this filter.</p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-3 text-xs font-bold text-orange-600 hover:underline"
            >
              Reset to All Venues
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PRESERVED FOOTER: PROTOTYPE ROUTE PREVIEW (EXACT & UNTOUCHED)             */}
        {/* ========================================================================= */}
        <div className="relative text-center mt-12 pt-10 border-t border-orange-100/80 max-w-xl mx-auto">
          {/* Subtle Background Glow Blob behind top icon */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-64 h-64 bg-orange-400/20 blur-[80px] rounded-full pointer-events-none -z-10" />

          {/* Brand Icon */}
          <div className="w-16 h-16 rounded-3xl bg-orange-500 text-white flex items-center justify-center mx-auto mb-6 shadow-xl shadow-orange-500/25">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>

          {/* High-Contrast Bold Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200/80 text-orange-800 text-xs font-extrabold uppercase tracking-wider mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
            <span>✨ Prototype Route Preview</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Exploring New Horizons!
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-md mx-auto leading-relaxed">
            This secondary route is scheduled for Phase 2 development. The primary client demonstration focus is currently the interactive homepage prototype.
          </p>

          {/* "What's Coming" Teaser Section */}
          <div className="mt-8 pt-6 pb-2 border-t border-orange-100/70 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-left sm:text-center max-w-lg mx-auto">
            <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-2xl border border-orange-100/60 shadow-xs flex sm:flex-col items-center gap-3 sm:gap-1.5 transition-transform hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-gray-800">Curated Spots</h4>
                <p className="text-[11px] text-gray-500 font-medium">Handpicked locations</p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-2xl border border-orange-100/60 shadow-xs flex sm:flex-col items-center gap-3 sm:gap-1.5 transition-transform hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-gray-800">Verified Buddies</h4>
                <p className="text-[11px] text-gray-500 font-medium">Screened activity peers</p>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-xs p-3.5 rounded-2xl border border-orange-100/60 shadow-xs flex sm:flex-col items-center gap-3 sm:gap-1.5 transition-transform hover:-translate-y-0.5">
              <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-gray-800">Safe Escrow</h4>
                <p className="text-[11px] text-gray-500 font-medium">Protected payments</p>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/30 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to BindaasBuddy Homepage</span>
            </Link>
          </div>
        </div>

      </Container>
    </div>
  );
}

// Named alias export for explicit PrototypeRoute imports
export { NotFound as PrototypeRoute };
