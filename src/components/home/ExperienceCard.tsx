"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Coffee, MapPin, Gamepad2, Mountain, ArrowRight } from "lucide-react";
import { Experience } from "@/types/experience";
import { formatCurrencyINR } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const getIcon = (type: Experience["iconType"]) => {
    switch (type) {
      case "cafe":
        return <Coffee className="w-4 h-4 text-white" />;
      case "location":
        return <MapPin className="w-4 h-4 text-white" />;
      case "game":
        return <Gamepad2 className="w-4 h-4 text-white" />;
      case "adventure":
        return <Mountain className="w-4 h-4 text-white" />;
      default:
        return <Coffee className="w-4 h-4 text-white" />;
    }
  };

  const handleClick = () => {
    trackEvent({
      name: "experience_clicked",
      properties: {
        id: experience.id,
        title: experience.title,
        price: experience.price,
      },
    });
  };

  return (
    <Link
      href={`/explore?activity=${encodeURIComponent(experience.title)}`}
      onClick={handleClick}
      className="group relative block rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 aspect-[4/3] sm:aspect-[4/3]"
    >
      {/* Background Image */}
      <Image
        src={experience.image}
        alt={experience.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
      />

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5 group-hover:from-black/90 transition-colors duration-300" />

      {/* Bottom Content Bar */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between z-10">

        {/* Left: Icon + Title + Price */}
        <div className="flex flex-col min-w-0 pr-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              {getIcon(experience.iconType)}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-wide truncate drop-shadow-sm">
              {experience.title}
            </h3>
          </div>

          <div className="text-xs sm:text-sm font-medium text-orange-200/90 pl-8">
            <span className="font-bold text-white text-sm sm:text-base">
              {formatCurrencyINR(experience.price)}
            </span>
            <span className="text-gray-300"> / {experience.priceUnit}</span>
          </div>
        </div>

        {/* Right: Circular Arrow Button */}
        <div className="w-10 h-10 rounded-full bg-white text-gray-900 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center flex-shrink-0 shadow-lg transition-all duration-300 group-hover:scale-110">
          <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>

      </div>
    </Link>
  );
}

