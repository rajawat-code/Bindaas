"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Sun,
  Coins,
  ShieldCheck,
  Camera,
  UserCheck,
  Heart,
  Share2,
  Navigation,
  CheckCircle2,
  Sparkles,
  Flame,
  Check,
  X,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ExperienceDetailClientProps {
  slug?: string;
}

export function ExperienceDetailClient({ slug = "tapri-central" }: ExperienceDetailClientProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [copied, setCopied] = useState(false);
  const [requestedBuddies, setRequestedBuddies] = useState<Record<string, boolean>>({});
  const [activeModalBuddy, setActiveModalBuddy] = useState<string | null>(null);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSendRequest = (buddyId: string) => {
    setRequestedBuddies((prev) => ({ ...prev, [buddyId]: true }));
    setActiveModalBuddy(buddyId);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-gray-900 pb-28 lg:pb-16 antialiased">
      {/* Top Header Bar */}
      <header className="border-b border-orange-100/80 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-700 hover:text-orange-600 transition-colors py-2 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4 text-orange-500" />
            <span>Back to Explore</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/90 border border-amber-300/80 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3 h-3 text-amber-600 animate-pulse" />
              <span>PROTOTYPE PREVIEW</span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share experience"
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-orange-50 text-gray-700 hover:text-orange-600 flex items-center justify-center transition-colors border border-gray-200/60 active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        
        {/* Real-Time Buddy Activity Alert Banner */}
        <div className="mb-6 p-3 px-4 rounded-2xl bg-orange-500/10 border border-orange-300/60 text-orange-950 text-xs sm:text-sm font-medium flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-2.5 w-2.5 relative flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500" />
            </span>
            <span className="truncate">
              🔥 <strong>3 other buddies</strong> are looking at this spot right now
            </span>
          </div>
          <span className="text-[11px] font-bold text-orange-700 hidden sm:inline whitespace-nowrap">
            Updated 1 min ago
          </span>
        </div>

        {/* 12-Column Responsive Layout: Left 8 Cols (Details) + Right 4 Cols (Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ========================================================================= */}
          {/* LEFT COLUMN: EXPERIENCE DETAILS (8 Cols on Desktop)                       */}
          {/* ========================================================================= */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* 1. Main Cover Hero Card */}
            <div className="relative w-full aspect-video sm:aspect-[2.2/1] lg:aspect-[2.4/1] rounded-3xl overflow-hidden shadow-xl border-4 border-white group select-none bg-gray-950">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80"
                alt="Tapri Central twilight rooftop cafe in Jaipur"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 pointer-events-none" />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Rating */}
                  <div className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-md border border-white/60 flex items-center gap-1.5 text-xs font-bold text-gray-900">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>4.8</span>
                    <span className="text-gray-400 font-normal">(1,420 reviews)</span>
                  </div>

                  {/* Category */}
                  <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-white text-xs font-semibold">
                    Cafe &amp; Hangout
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Distance */}
                  <div className="bg-emerald-500 text-white backdrop-blur-md px-3 py-1 rounded-full shadow-md text-xs font-bold flex items-center gap-1">
                    <Navigation className="w-3 h-3 fill-current" />
                    <span>2.5 km AWAY</span>
                  </div>

                  {/* Favorite Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setIsFavorited((prev) => !prev)}
                    aria-label={isFavorited ? "Saved to favorites" : "Save to favorites"}
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all active:scale-95",
                      isFavorited
                        ? "bg-rose-500 border-rose-400 text-white shadow-md shadow-rose-500/40"
                        : "bg-black/40 border-white/30 text-white hover:bg-black/60"
                    )}
                  >
                    <Heart className={cn("w-4 h-4", isFavorited && "fill-current")} />
                  </button>
                </div>
              </div>

              {/* Bottom Title Overlay */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-10 text-white">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/90 text-white text-[11px] font-bold uppercase tracking-wider mb-2">
                  <span>Jaipur Pilot Favorite</span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white drop-shadow-sm">
                  Tapri Central, C-Scheme
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-gray-200 flex items-center gap-1.5 font-normal max-w-xl truncate">
                  <MapPin className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                  <span>B-4 E, 3rd Floor, Surana Jewellers Building, Opposite Central Park, C-Scheme, Jaipur</span>
                </p>
              </div>
            </div>

            {/* 2. Fast Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="bg-white p-4 rounded-2xl border border-orange-100/70 shadow-xs flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Timings</p>
                  <p className="text-sm font-bold text-gray-900">7:30 AM – 10:15 PM</p>
                  <p className="text-[11px] text-emerald-600 font-medium">Open Daily • High Footfall</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-orange-100/70 shadow-xs flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Atmosphere</p>
                  <p className="text-sm font-bold text-gray-900">Chill • Rooftop • Sunset</p>
                  <p className="text-[11px] text-gray-500 font-medium">Golden Hour Peak (5–7 PM)</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-orange-100/70 shadow-xs flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Avg Spend</p>
                  <p className="text-sm font-bold text-gray-900">₹350 / person</p>
                  <p className="text-[11px] text-gray-500 font-medium">Chai, Bun Maska &amp; Maggi</p>
                </div>
              </div>
            </div>

            {/* 3. About the Spot */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-orange-100/70 shadow-xs">
              <h2 className="text-lg sm:text-xl font-bold text-gray-950 mb-3">
                Why Buddies Love Hanging Out Here
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                Perched right opposite Central Park, <strong>Tapri Central</strong> is Jaipur&apos;s most iconic rooftop cafe. 
                Beloved for its handcrafted cutting chai served in clay kulhads, mouth-watering bun maska, and unhurried terrace ambiance overlooking the Aravali ridge, it offers the ultimate low-pressure icebreaker setting for first-time meetups with your Bindaas Buddy.
              </p>
            </div>

            {/* 4. Meetup Vibes */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-orange-100/70 shadow-xs">
              <h3 className="text-base sm:text-lg font-bold text-gray-950 mb-3 flex items-center gap-2">
                <span>Meetup Vibes at Tapri</span>
                <span className="text-xs font-normal text-gray-500">(Recommended activities)</span>
              </h3>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
                {[
                  "💬 Deep Conversations",
                  "📷 Photography & Sunset Snaps",
                  "🍴 Foodies & Kulhad Chai",
                  "🏔️ Rooftop Central Park View",
                  "🎲 Board Games & Chill",
                  "💻 Co-Working & Casual Talks",
                ].map((vibe, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-full bg-orange-50/80 border border-orange-200/70 text-orange-950 text-xs font-semibold whitespace-nowrap flex-shrink-0"
                  >
                    {vibe}
                  </span>
                ))}
              </div>
            </div>

            {/* 5. Venue Sneak Peek Gallery */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-orange-100/70 shadow-xs">
              <h3 className="text-base sm:text-lg font-bold text-gray-950 mb-3">
                Venue Sneak Peek
              </h3>

              <div className="flex gap-3 overflow-x-auto snap-x pb-2 scrollbar-none sm:grid sm:grid-cols-4 sm:gap-3.5 sm:overflow-visible">
                {[
                  {
                    title: "Kulhad Chai & Bun Maska",
                    src: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
                  },
                  {
                    title: "Sunset Terrace Seating",
                    src: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80",
                  },
                  {
                    title: "Cozy Indoor Lounges",
                    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
                  },
                  {
                    title: "Central Park Skyline View",
                    src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="relative w-44 sm:w-auto aspect-square rounded-2xl overflow-hidden shadow-xs border border-gray-100 group flex-shrink-0 snap-center"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 176px, 200px"
                      className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-bold text-white truncate drop-shadow-xs">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Enterprise Safety & Geofencing */}
            <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-lg border border-emerald-800/60">
              <div className="flex items-center gap-2 mb-2 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Enterprise Safety Architecture</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-2">
                BindaasBuddy Safety Verified Partner
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-normal mb-5">
                Every buddy meetup at Tapri Central operates under active platform safeguards to ensure respectful, completely platonic peer interactions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="bg-emerald-900/60 p-3.5 rounded-2xl border border-emerald-700/50">
                  <div className="w-7 h-7 rounded-lg bg-emerald-800/80 text-emerald-300 flex items-center justify-center mb-2">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1">Verified Public Venue</h4>
                  <p className="text-[11px] text-emerald-200/80 leading-normal">
                    100% open public venue with high visibility and continuous civilian footfall.
                  </p>
                </div>

                <div className="bg-emerald-900/60 p-3.5 rounded-2xl border border-emerald-700/50">
                  <div className="w-7 h-7 rounded-lg bg-emerald-800/80 text-emerald-300 flex items-center justify-center mb-2">
                    <Camera className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1">CCTV Monitored</h4>
                  <p className="text-[11px] text-emerald-200/80 leading-normal">
                    Premises equipped with commercial CCTV camera coverage by venue management.
                  </p>
                </div>

                <div className="bg-emerald-900/60 p-3.5 rounded-2xl border border-emerald-700/50">
                  <div className="w-7 h-7 rounded-lg bg-emerald-800/80 text-emerald-300 flex items-center justify-center mb-2">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white mb-1">Strictly Platonic</h4>
                  <p className="text-[11px] text-emerald-200/80 leading-normal">
                    Zero-tolerance anti-harassment policy enforced under Buddy Code of Conduct.
                  </p>
                </div>
              </div>

              {/* Stylized Geofencing Radar Map Card */}
              <div className="relative aspect-[2.6/1] sm:aspect-[3.2/1] rounded-2xl overflow-hidden bg-emerald-900/40 border border-emerald-700/60 flex items-center justify-center p-4">
                {/* Concentric radar pulses */}
                <div className="absolute w-44 h-44 rounded-full border border-emerald-500/20 animate-ping pointer-events-none" />
                <div className="absolute w-28 h-28 rounded-full border border-emerald-400/40 pointer-events-none" />
                <div className="absolute w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-emerald-400" />
                </div>

                {/* Radar label */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Geofenced Public Perimeter Active (500m Radius)</span>
                  </span>
                  <span className="hidden sm:inline text-emerald-400 font-mono text-[10px]">
                    26.9054° N, 75.8083° E
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: INTERACTIVE HANDSHAKE SIDEBAR (4 Cols on Desktop, Sticky)   */}
          {/* ========================================================================= */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
            
            {/* Dark Glassmorphism Interactive Box */}
            <div className="bg-[#101726] text-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/10 relative overflow-hidden">
              
              {/* Subtle Ambient Glow inside dark card */}
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Sidebar Header */}
              <div className="relative z-10 mb-5 pb-4 border-b border-white/10">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    Buddies Interested Today
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    2 Online
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-normal">
                  Looking to hang out at Tapri Central for chai &amp; conversations today.
                </p>
              </div>

              {/* Candidate Cards List */}
              <div className="space-y-4 relative z-10">
                
                {/* Candidate 1: Priya Sharma (24) */}
                <div className="bg-white/5 hover:bg-white/[0.08] transition-colors rounded-2xl p-4 border border-white/10 flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden ring-2 ring-orange-500/60 flex-shrink-0 bg-gray-800">
                      <Image
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                        alt="Priya Sharma"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#101726]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-sm font-bold text-white truncate">
                          Priya Sharma, <span className="font-medium text-gray-300">24</span>
                        </h4>
                        <div className="flex items-center gap-1 text-amber-400 text-xs font-bold flex-shrink-0">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>4.8</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                        Hindi, English, Rajasthani
                      </p>
                      <p className="text-[11px] text-orange-300 font-medium truncate mt-0.5">
                        Foodie • Cafe Lover • Rooftop Chills
                      </p>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={() => handleSendRequest("priya")}
                    className={cn(
                      "w-full py-2.5 px-4 rounded-xl font-bold text-xs shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-2",
                      requestedBuddies["priya"]
                        ? "bg-emerald-600 text-white shadow-emerald-600/30"
                        : "bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white shadow-orange-500/25"
                    )}
                  >
                    {requestedBuddies["priya"] ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Request Sent to Priya!</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send Meetup Request</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Candidate 2: Rohan Mehta (26) */}
                <div className="bg-white/5 hover:bg-white/[0.08] transition-colors rounded-2xl p-4 border border-white/10 flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden ring-2 ring-orange-500/60 flex-shrink-0 bg-gray-800">
                      <Image
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                        alt="Rohan Mehta"
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#101726]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-sm font-bold text-white truncate">
                          Rohan Mehta, <span className="font-medium text-gray-300">26</span>
                        </h4>
                        <div className="flex items-center gap-1 text-amber-400 text-xs font-bold flex-shrink-0">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>4.9</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                        Hindi, English
                      </p>
                      <p className="text-[11px] text-orange-300 font-medium truncate mt-0.5">
                        Trekker • Sports • Free After 5 PM
                      </p>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    onClick={() => handleSendRequest("rohan")}
                    className={cn(
                      "w-full py-2.5 px-4 rounded-xl font-bold text-xs shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-2",
                      requestedBuddies["rohan"]
                        ? "bg-emerald-600 text-white shadow-emerald-600/30"
                        : "bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white shadow-orange-500/25"
                    )}
                  >
                    {requestedBuddies["rohan"] ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Request Sent to Rohan!</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send Meetup Request</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

              {/* Sidebar Trust & Safety Footer */}
              <div className="mt-5 pt-4 border-t border-white/10 text-center text-xs text-gray-400 space-y-1.5 relative z-10">
                <p className="font-bold text-white flex items-center justify-center gap-1.5 text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Secure &amp; Screened Profiles</span>
                </p>
                <p className="text-[10px] text-gray-500">
                  Government ID verified • Zero advance cash needed • Instant peer chat confirmation
                </p>
              </div>

            </div>

          </div>

        </div>

      </main>

      {/* ========================================================================= */}
      {/* MOBILE STICKY BOTTOM ACTION BAR (< lg only)                               */}
      {/* ========================================================================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#101726]/95 backdrop-blur-md p-3 px-4 border-t border-white/15 flex items-center justify-between gap-3 lg:hidden shadow-2xl">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex -space-x-2 overflow-hidden flex-shrink-0">
            <div className="relative w-8 h-8 rounded-full ring-2 ring-[#101726] overflow-hidden bg-gray-700">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                alt="Priya"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <div className="relative w-8 h-8 rounded-full ring-2 ring-[#101726] overflow-hidden bg-gray-700">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
                alt="Rohan"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">2 Buddies Online</p>
            <p className="text-[10px] text-emerald-400 font-medium truncate flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Ready for Tapri Central
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleSendRequest("priya")}
          className="bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-lg shadow-orange-500/30 active:scale-95 transition-transform flex-shrink-0"
        >
          Find a Buddy Here
        </button>
      </div>

      {/* Confirmation Modal (Prototype Demo Feedback) */}
      {activeModalBuddy && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveModalBuddy(null)}
        >
          <div
            className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-orange-100 animate-in zoom-in-95 duration-200 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModalBuddy(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-black text-gray-900 mb-1">
              Request Sent!
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed mb-4">
              We&apos;ve notified <strong>{activeModalBuddy === "priya" ? "Priya Sharma" : "Rohan Mehta"}</strong> about your interest to meet at <strong>Tapri Central</strong> today. Estimated peer response time is ~15 minutes.
            </p>

            <div className="p-3 bg-orange-50 rounded-2xl border border-orange-200/60 text-[11px] text-orange-900 mb-4 text-left space-y-1">
              <p className="font-bold flex items-center gap-1 text-orange-950">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
                <span>Next Steps for Safety:</span>
              </p>
              <p>• Meet only in open public sections of the venue.</p>
              <p>• Settle personal food &amp; chai bills directly at the venue counter.</p>
            </div>

            <button
              type="button"
              onClick={() => setActiveModalBuddy(null)}
              className="w-full py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition active:scale-95 shadow-md shadow-orange-500/25"
            >
              Got It, Thanks!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

