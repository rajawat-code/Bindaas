"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, Heart, MapPin, MessageCircle } from "lucide-react";
import { Buddy } from "@/types/buddy";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface BuddyCardProps {
  buddy: Buddy;
  onSelect?: (buddy: Buddy) => void;
}

export function BuddyCard({ buddy, onSelect }: BuddyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = !isFavorited;
    setIsFavorited(nextState);

    trackEvent({
      name: nextState ? "buddy_favorited" : "buddy_unfavorited",
      properties: { id: buddy.id, name: buddy.name },
    });
  };

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(buddy);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="group bg-white rounded-3xl p-3 sm:p-3.5 border border-orange-100/70 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col h-full hover:-translate-y-1 cursor-pointer"
    >
      {/* Profile Image & Online Badge */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-100">
        <Image
          src={buddy.image}
          alt={buddy.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Online Indicator Badge */}
        {buddy.isOnline && (
          <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full shadow-sm border border-emerald-100 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-gray-700">Online</span>
          </div>
        )}
      </div>

      {/* Profile Details */}
      <div className="pt-3 pb-1 px-1 flex-1 flex flex-col justify-between">
        
        {/* Top Details Block */}
        <div>
          {/* Name & Age Row + Favorite Heart Button */}
          <div className="flex items-center justify-between gap-1">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors truncate">
              {buddy.name}, <span className="text-sm sm:text-base font-semibold text-gray-700">{buddy.age}</span>
            </h3>

            {/* Favorite Toggle Button */}
            <button
              type="button"
              onClick={toggleFavorite}
              aria-label={isFavorited ? `Remove ${buddy.name} from favorites` : `Add ${buddy.name} to favorites`}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0",
                isFavorited
                  ? "text-rose-500 bg-rose-50"
                  : "text-gray-400 hover:text-rose-500 hover:bg-gray-100"
              )}
            >
              <Heart
                className={cn(
                  "w-4 h-4 transition-transform active:scale-125",
                  isFavorited && "fill-current"
                )}
              />
            </button>
          </div>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-1.5 mt-0.5">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-xs sm:text-sm font-extrabold text-gray-900">
              {buddy.rating.toFixed(1)}
            </span>
            <span className="text-xs text-gray-400 font-medium">
              ({buddy.reviewCount})
            </span>
          </div>

          {/* Location & Languages */}
          <div className="mt-2 flex flex-col gap-1 text-sm text-gray-600">
            <span className="flex items-center gap-1.5 truncate">
              <MapPin size={14} className="text-gray-400 flex-shrink-0" />
              <span className="truncate">{buddy.location}</span>
            </span>
            <span className="flex items-center gap-1.5 truncate">
              <MessageCircle size={14} className="text-gray-400 flex-shrink-0" />
              <span className="truncate">{buddy.languages.join(", ")}</span>
            </span>
          </div>
        </div>

        {/* Hobbies (Card Footer) */}
        <div className="mt-3 pt-2.5 border-t border-gray-100">
          <p className="text-xs text-gray-500 font-medium truncate">
            {buddy.hobbies.join(" • ")}
          </p>
        </div>

      </div>
    </div>
  );
}
