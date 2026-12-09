"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function BecomeBuddyCard() {
  const handleClick = () => {
    trackEvent({
      name: "become_buddy_clicked",
      properties: { source: "home_grid_card" },
    });
  };

  return (
    <div className="relative rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-[#FFF5EC] via-[#FFF0E2] to-[#FFE8D6] border border-orange-200/70 shadow-card flex flex-col justify-between overflow-hidden group hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">

      {/* Decorative Background Cityscape / Monument Motif */}
      <div className="absolute right-0 bottom-0 w-36 h-36 opacity-15 pointer-events-none text-orange-900">
        <svg viewBox="0 0 100 100" fill="currentColor">
          {/* Heritage palace domes silhouette */}
          <path d="M10 90h80v10H10zM20 90V60h15v30zM50 90V40c0-10-8-15-8-15s-8 5-8 15v50zM65 90V55h15v35z" />
          <circle cx="42" cy="22" r="3" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Sparkle Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-200/60 text-orange-900 text-[11px] font-bold tracking-wide uppercase mb-3">
          <Sparkles className="w-3 h-3 text-orange-600" />
          <span>Join Our Community</span>
        </div>

        {/* Headline */}
        <h3 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight leading-snug">
          Have a passion for meeting people?
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
          Turn your local knowledge and interests into meaningful experiences.
        </p>
      </div>

      {/* Explorer Character Illustration & CTA Button */}
      <div className="relative z-10 mt-6 pt-4 flex flex-col gap-4">

        {/* Friendly Traveler Illustration */}
        <div className="flex justify-end pr-2 -mb-2">
          <div className="w-20 h-24 relative opacity-90 group-hover:scale-105 transition-transform duration-300">
            <svg viewBox="0 0 80 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Backpack */}
              <rect x="18" y="32" width="22" height="34" rx="8" fill="#F97316" fillOpacity="0.8" />
              <rect x="22" y="38" width="14" height="12" rx="4" fill="#EA580C" />
              {/* Traveler Head & Cap */}
              <circle cx="45" cy="22" r="11" fill="#FED7AA" />
              <path d="M35 18c0-6 4-11 11-11 6 0 13 4 15 9l-26 2z" fill="#C2410C" />
              <path d="M48 18h16v3H48z" fill="#9A3412" />
              {/* Face Details */}
              <circle cx="47" cy="22" r="1.5" fill="#7C2D12" />
              <path d="M44 26c2 2 5 2 7 0" stroke="#7C2D12" strokeWidth="1.5" strokeLinecap="round" />
              {/* Body & Shirt */}
              <path d="M34 33c3-3 8-5 13-5 7 0 15 3 17 9l-4 35H32l2-39z" fill="#FFFFFF" />
              {/* Backpack straps */}
              <path d="M38 33v24" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
              {/* Legs */}
              <path d="M38 72v18M52 72v18" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href="/become-a-buddy"
          onClick={handleClick}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm tracking-wide shadow-md shadow-orange-500/25 transition-all duration-200 group-hover:shadow-lg group-hover:shadow-orange-500/35 active:scale-95"
        >
          <span>Become a Bindaas Buddy</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </div>
  );
}

