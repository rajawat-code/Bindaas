"use client";

import React from "react";
import Image from "next/image";
import { X, MapPin, Clock, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { Experience } from "@/types/experience";
import { formatCurrencyINR } from "@/lib/utils";

interface ExperienceModalProps {
  experience: Experience | null;
  onClose: () => void;
}

export function ExperienceModal({ experience, onClose }: ExperienceModalProps) {
  if (!experience) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close experience details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center shadow-md transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Experience Cover Image */}
        <div className="relative h-56 w-full bg-gray-900">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex items-center gap-1.5 text-xs text-orange-300 font-semibold mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{experience.location}</span>
            </div>
            <h3 id="experience-modal-title" className="text-2xl font-black">
              {experience.title}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {/* Price & Meta Details */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div>
              <span className="text-2xl font-black text-gray-900">
                {formatCurrencyINR(experience.price)}
              </span>
              <span className="text-sm text-gray-500 font-medium">
                {" "}/ {experience.priceUnit}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-600 font-medium">
              {experience.duration && (
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span>{experience.duration}</span>
                </div>
              )}
              {experience.groupSize && (
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-orange-500" />
                  <span>{experience.groupSize}</span>
                </div>
              )}
            </div>
          </div>

          {/* Tagline */}
          {experience.tagline && (
            <p className="text-sm text-gray-700 italic font-normal bg-orange-50/70 p-3 rounded-2xl border border-orange-100">
              &ldquo;{experience.tagline}&rdquo;
            </p>
          )}

          {/* Highlights */}
          {experience.highlights && experience.highlights.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Experience Highlights
              </h4>
              <ul className="space-y-1.5">
                {experience.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* What's Included */}
          {experience.included && experience.included.length > 0 && (
            <div className="pt-2">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                What&apos;s Included
              </h4>
              <div className="flex flex-wrap gap-2">
                {experience.included.map((inc, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium"
                  >
                    ✓ {inc}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Prototype Call to Action */}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => alert(`Prototype demonstration: Booking for ${experience.title} will connect in future releases.`)}
              className="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-md shadow-orange-500/25 flex items-center justify-center gap-2 transition active:scale-95"
            >
              <span>Book Experience ({formatCurrencyINR(experience.price)})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-gray-400">
              Prototype demo &bull; Safe peer booking with zero advance platform fees
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

