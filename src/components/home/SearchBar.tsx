"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Compass, Users, Search, ChevronDown, Check, Clock } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface CityOption {
  name: string;
  value: string;
  available: boolean;
}

const CITIES: CityOption[] = [
  { name: "Jaipur", value: "Jaipur", available: true },
  { name: "Udaipur", value: "Udaipur", available: false },
  { name: "Delhi NCR", value: "Delhi-NCR", available: false },
  { name: "Mumbai", value: "Mumbai", available: false },
  { name: "Bengaluru", value: "Bengaluru", available: false },
];

const ACTIVITIES = [
  { value: "all", label: "Explore Activities" },
  { value: "Cafe", label: "Cafe & Hangout" },
  { value: "CityExploration", label: "City Exploration" },
  { value: "FunGames", label: "Fun & Games" },
  { value: "Adventure", label: "Adventure" },
];

const BUDDY_TYPES = [
  { value: "Any", label: "Any" },
  { value: "LocalGuide", label: "Local Guide" },
  { value: "ActivityPartner", label: "Activity Partner" },
  { value: "TravelEnthusiast", label: "Travel Enthusiast" },
  { value: "Foodie", label: "Foodie Explorer" },
];

export function SearchBar() {
  const router = useRouter();

  const [city, setCity] = useState("Jaipur");
  const [activity, setActivity] = useState("all");
  const [buddyType, setBuddyType] = useState("Any");

  // Custom City Dropdown State
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [comingSoonCity, setComingSoonCity] = useState<string | null>(null);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCityOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsCityOpen(false);
      }
    }

    if (isCityOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCityOpen]);

  // Clear "Coming Soon" feedback timer
  useEffect(() => {
    if (comingSoonCity) {
      const timer = setTimeout(() => {
        setComingSoonCity(null);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [comingSoonCity]);

  const handleCitySelect = (c: CityOption) => {
    if (c.available) {
      setCity(c.name);
      setIsCityOpen(false);
      setComingSoonCity(null);
    } else {
      // Coming soon city clicked: provide gentle feedback, do not change selected city
      setComingSoonCity(c.name);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (activity && activity !== "all") params.set("activity", activity);
    if (buddyType && buddyType !== "Any") params.set("buddyType", buddyType);

    trackEvent({
      name: "search_submitted",
      properties: { city, activity, buddyType },
    });

    const queryString = params.toString();
    const targetUrl = `/explore${queryString ? `?${queryString}` : ""}`;

    router.push(targetUrl);
  };

  return (
    <div id="search-section" className="w-full">
      <form
        onSubmit={handleSearch}
        className="bg-white/95 backdrop-blur-md p-1.5 sm:py-1.5 sm:px-2 rounded-2xl sm:rounded-full border border-orange-100 shadow-[0_8px_24px_-4px_rgba(249,115,22,0.08),0_2px_8px_-1px_rgba(0,0,0,0.04)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-0">
          
          {/* 1. Location (City) with "Coming Soon" Dropdown */}
          <div
            ref={cityDropdownRef}
            className="flex-1 flex items-center px-3 sm:px-3.5 py-1.5 sm:py-1 relative group"
          >
            <div
              onClick={() => setIsCityOpen((prev) => !prev)}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 mr-2.5 flex-shrink-0 group-hover:bg-orange-100 transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>

            <div className="flex-1 min-w-0">
              <label
                htmlFor="search-city-btn"
                className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider cursor-pointer"
                onClick={() => setIsCityOpen((prev) => !prev)}
              >
                Your City
              </label>

              <div className="relative flex items-center">
                <button
                  type="button"
                  id="search-city-btn"
                  role="combobox"
                  aria-expanded={isCityOpen}
                  aria-haspopup="listbox"
                  aria-controls="city-listbox"
                  onClick={() => setIsCityOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-bold text-gray-900 focus:outline-none pr-4 cursor-pointer select-none"
                >
                  <span className="truncate">{city}</span>
                </button>
                <ChevronDown
                  onClick={() => setIsCityOpen((prev) => !prev)}
                  className={cn(
                    "w-3 h-3 text-gray-400 absolute right-0 cursor-pointer group-hover:text-orange-500 transition-transform duration-200",
                    isCityOpen && "rotate-180 text-orange-500"
                  )}
                />
              </div>

              {/* Custom City Dropdown Menu */}
              {isCityOpen && (
                <div
                  id="city-listbox"
                  role="listbox"
                  aria-label="Select City"
                  className="absolute top-[calc(100%+8px)] left-0 z-50 w-full sm:w-64 max-h-60 overflow-y-auto bg-white rounded-2xl shadow-xl border border-orange-100/90 p-1.5 focus:outline-none animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="px-2.5 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Pilot &amp; Upcoming Cities
                  </div>

                  <div className="space-y-0.5">
                    {CITIES.map((c) => {
                      const isSelected = city === c.name;
                      return (
                        <div
                          key={c.name}
                          role="option"
                          aria-selected={isSelected}
                          aria-disabled={!c.available}
                          tabIndex={c.available ? 0 : -1}
                          onClick={() => handleCitySelect(c)}
                          onKeyDown={(e) => {
                            if (c.available && (e.key === "Enter" || e.key === " ")) {
                              e.preventDefault();
                              handleCitySelect(c);
                            }
                          }}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors",
                            c.available
                              ? isSelected
                                ? "bg-orange-50/80 text-orange-900 font-bold cursor-pointer"
                                : "text-gray-800 font-semibold hover:bg-orange-50/50 hover:text-orange-700 cursor-pointer"
                              : "text-gray-400 font-medium cursor-not-allowed hover:bg-gray-50/60 select-none"
                          )}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="truncate">{c.name}</span>
                            {c.available && isSelected && (
                              <Check className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                            )}
                          </div>

                          {!c.available && (
                            <span className="inline-flex items-center text-[10px] font-semibold text-gray-400 bg-gray-100 border border-gray-200/60 px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
                              Coming Soon
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Subtle Interactive Helper Notice */}
                  {comingSoonCity && (
                    <div className="mt-1.5 mx-1 p-2 rounded-xl bg-amber-50 border border-amber-200/80 text-[11px] text-amber-800 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                      <span>We&apos;re launching operations in <strong>{comingSoonCity}</strong> soon!</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Vertical Divider 1 */}
          <div className="hidden sm:block w-px h-7 bg-orange-100/90 self-center flex-shrink-0" aria-hidden="true" />

          {/* 2. Activity / What do you want to do */}
          <div className="flex-1 flex items-center px-3 sm:px-3.5 py-1.5 sm:py-1 relative group cursor-pointer">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 mr-2.5 flex-shrink-0 group-hover:bg-orange-100 transition-colors">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <label htmlFor="search-activity" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                What do you want to do?
              </label>
              <div className="relative flex items-center">
                <select
                  id="search-activity"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full appearance-none bg-transparent text-xs sm:text-sm font-bold text-gray-900 focus:outline-none pr-4 cursor-pointer truncate"
                >
                  {ACTIVITIES.map((a) => (
                    <option key={a.value} value={a.value}>
                      {a.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3 h-3 text-gray-400 absolute right-0 pointer-events-none group-hover:text-orange-500 transition-colors" />
              </div>
            </div>
          </div>

          {/* Vertical Divider 2 */}
          <div className="hidden sm:block w-px h-7 bg-orange-100/90 self-center flex-shrink-0" aria-hidden="true" />

          {/* 3. Buddy Type / Find a Buddy */}
          <div className="flex-1 flex items-center px-3 sm:px-3.5 py-1.5 sm:py-1 relative group cursor-pointer">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 mr-2.5 flex-shrink-0 group-hover:bg-orange-100 transition-colors">
              <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <label htmlFor="search-buddy-type" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Find a Buddy
              </label>
              <div className="relative flex items-center">
                <select
                  id="search-buddy-type"
                  value={buddyType}
                  onChange={(e) => setBuddyType(e.target.value)}
                  className="w-full appearance-none bg-transparent text-xs sm:text-sm font-bold text-gray-900 focus:outline-none pr-4 cursor-pointer"
                >
                  {BUDDY_TYPES.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3 h-3 text-gray-400 absolute right-0 pointer-events-none group-hover:text-orange-500 transition-colors" />
              </div>
            </div>
          </div>

          {/* 4. Search CTA Button */}
          <div className="p-0.5 sm:pl-1.5 flex-shrink-0">
            <button
              type="submit"
              className="w-full sm:w-auto h-10 px-5 sm:px-6 rounded-xl sm:rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm tracking-wide shadow-sm shadow-orange-500/25 transition-all duration-200 active:scale-95 hover:shadow-md hover:shadow-orange-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 flex items-center justify-center gap-2"
            >
              <Search className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Search</span>
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}
