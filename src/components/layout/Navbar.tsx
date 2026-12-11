"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search, Menu, X } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchTriggerRef = useRef<HTMLButtonElement | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  const toggleSearch = (triggerEl: HTMLButtonElement) => {
    searchTriggerRef.current = triggerEl;
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen((prev) => !prev);
  };

  // Scroll lock when mobile drawer is open + Escape key & viewport resize handlers
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFDFB]/95 backdrop-blur-md border-b border-orange-100/60 transition-all shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)] print:hidden">
        <Container size="wide">
          <div className="flex items-center justify-between h-20">
            
            {/* Left: Brand Logo & Tagline */}
            <Link href="/" className="flex items-center gap-3 group">
              {/* Custom Friendly Logo Icon */}
              <div className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/25 group-hover:scale-105 transition-transform flex-shrink-0">
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-white"
                >
                  <circle cx="11" cy="11" r="3.5" fill="currentColor" />
                  <circle cx="21" cy="11" r="3.5" fill="currentColor" />
                  <path
                    d="M6 23C6 19.5 8.5 17 12 17C14.2 17 15.3 18 16 19C16.7 18 17.8 17 20 17C23.5 17 26 19.5 26 23"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              
              <div className="flex flex-col">
                <div className="flex items-baseline tracking-tight">
                  <span className="text-xl font-black text-gray-900">Bindaas</span>
                  <span className="text-xl font-black text-orange-500">Buddy</span>
                </div>
                <span className="text-[11px] font-medium text-gray-500 -mt-0.5 tracking-normal">
                  Your City &amp; Activity Partner
                </span>
              </div>
            </Link>

            {/* Center: Desktop Navigation Links (Visible on xl+) */}
            <nav className="hidden xl:flex items-center space-x-1.5" aria-label="Main Navigation">
              {/* Home Pill */}
              <Link
                href="/"
                className="px-4 py-2 rounded-full text-sm font-semibold bg-orange-500 text-white shadow-sm shadow-orange-500/30 transition-colors"
              >
                Home
              </Link>

              {/* Explore with Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown("explore")}
                  className="flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50/60 transition"
                  aria-expanded={activeDropdown === "explore"}
                >
                  <span>Explore</span>
                  <ChevronDown className={cn("w-4 h-4 transition-transform duration-200 text-gray-500", activeDropdown === "explore" && "rotate-180 text-orange-500")} />
                </button>

                {activeDropdown === "explore" && (
                  <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-orange-100/80 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <Link
                      href="/explore?city=Jaipur"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Explore Jaipur
                    </Link>
                    <Link
                      href="/explore?category=popular"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Popular Experiences
                    </Link>
                    <Link
                      href="/explore?category=weekend"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      Weekend Hangouts
                    </Link>
                  </div>
                )}
              </div>

              {/* Activities with Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown("activities")}
                  className="flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50/60 transition"
                  aria-expanded={activeDropdown === "activities"}
                >
                  <span>Activities</span>
                  <ChevronDown className={cn("w-4 h-4 transition-transform duration-200 text-gray-500", activeDropdown === "activities" && "rotate-180 text-orange-500")} />
                </button>

                {activeDropdown === "activities" && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-orange-100/80 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <Link
                      href="/explore?activity=Cafe"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      ☕ Cafe &amp; Hangouts
                    </Link>
                    <Link
                      href="/explore?activity=CityExploration"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      🏰 City Exploration
                    </Link>
                    <Link
                      href="/explore?activity=FunGames"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      🎳 Fun &amp; Games
                    </Link>
                    <Link
                      href="/explore?activity=Adventure"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 font-medium"
                      onClick={() => setActiveDropdown(null)}
                    >
                      🌄 Adventure &amp; Treks
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="#buddies"
                className="px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50/60 transition"
              >
                Find Buddies
              </Link>

              <Link
                href="/become-a-buddy"
                className="px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50/60 transition"
              >
                Become a Buddy
              </Link>

              <Link
                href="#about"
                className="px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50/60 transition"
              >
                About
              </Link>

              <Link
                href="#contact"
                className="px-3.5 py-2 rounded-full text-sm font-medium text-gray-700 hover:text-orange-600 hover:bg-orange-50/60 transition"
              >
                Contact
              </Link>
            </nav>

            {/* Right: Desktop Actions (Visible on xl+) */}
            <div className="hidden xl:flex items-center space-x-3">
              <button
                type="button"
                aria-label="Search"
                aria-expanded={searchOpen}
                aria-controls="navbar-global-search-panel"
                onClick={(e) => toggleSearch(e.currentTarget)}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition focus:outline-none focus:ring-2 focus:ring-orange-500",
                  searchOpen
                    ? "bg-orange-100 text-orange-600"
                    : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                )}
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                href="/login"
                onClick={() => {
                  setActiveDropdown(null);
                  setSearchOpen(false);
                }}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium border transition shadow-sm",
                  pathname === "/login"
                    ? "text-orange-600 border-orange-300 bg-orange-50/70"
                    : "text-gray-700 hover:text-gray-900 border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50"
                )}
              >
                Login
              </Link>

              <Link
                href="/signup"
                onClick={() => {
                  setActiveDropdown(null);
                  setSearchOpen(false);
                }}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-semibold text-white transition shadow-sm shadow-orange-500/25 active:scale-95",
                  pathname === "/signup"
                    ? "bg-orange-600 ring-2 ring-orange-500/30"
                    : "bg-orange-500 hover:bg-orange-600"
                )}
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile & Tablet Header Controls (Visible on < xl) */}
            <div className="flex items-center xl:hidden space-x-2">
              <button
                type="button"
                aria-label="Search"
                aria-expanded={searchOpen}
                aria-controls="navbar-global-search-panel"
                onClick={(e) => toggleSearch(e.currentTarget)}
                className={cn(
                  "p-2 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-orange-500",
                  searchOpen ? "text-orange-600 bg-orange-50" : "text-gray-600 hover:text-orange-600"
                )}
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-700 hover:text-orange-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer Backdrop Overlay */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        className={cn(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 xl:hidden",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden="true"
      />

      {/* Mobile Navigation Slide-out Drawer */}
      <aside
        id="mobile-navigation-drawer"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
        className={cn(
          "fixed top-0 right-0 h-full w-[280px] bg-white shadow-2xl z-50 p-6 flex flex-col transform transition-transform duration-300 ease-in-out xl:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Drawer Header: Brand & Close Button */}
        <div className="flex items-center justify-between pb-5 border-b border-gray-100">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center shadow-sm shadow-orange-500/25 flex-shrink-0">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-white"
              >
                <circle cx="11" cy="11" r="3.5" fill="currentColor" />
                <circle cx="21" cy="11" r="3.5" fill="currentColor" />
                <path
                  d="M6 23C6 19.5 8.5 17 12 17C14.2 17 15.3 18 16 19C16.7 18 17.8 17 20 17C23.5 17 26 19.5 26 23"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex items-baseline tracking-tight">
              <span className="text-lg font-black text-gray-900">Bindaas</span>
              <span className="text-lg font-black text-orange-500">Buddy</span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="p-2 -mr-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body: Navigation Links */}
        <div className="flex-1 overflow-y-auto py-5 space-y-5">
          {/* Primary Navigation Group */}
          <nav className="flex flex-col space-y-5 border-b border-gray-100 pb-4" aria-label="Primary Mobile Links">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/explore?city=Jaipur"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              Explore Jaipur
            </Link>
            <Link
              href="#experiences"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              Activities &amp; Experiences
            </Link>
            <Link
              href="#buddies"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              Find Buddies
            </Link>
            <Link
              href="/become-a-buddy"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors flex items-center justify-between"
            >
              <span>Become a Buddy</span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">Pilot</span>
            </Link>
          </nav>

          {/* Secondary / Info Group */}
          <nav className="flex flex-col space-y-5 border-b border-gray-100 pb-4" aria-label="Secondary Mobile Links">
            <Link
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              About
            </Link>
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-700 hover:text-orange-500 transition-colors"
            >
              Contact
            </Link>
          </nav>
        </div>

        {/* Drawer Footer: Auth Links */}
        <div className="pt-4 border-t border-gray-100 mt-auto">
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "block w-full py-2.5 text-center border rounded-xl text-sm font-bold transition-colors",
              pathname === "/login"
                ? "border-orange-300 bg-orange-50 text-orange-600"
                : "border-gray-200 text-gray-800 hover:bg-gray-50"
            )}
          >
            Login
          </Link>
          <Link
            href="/signup"
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "block w-full py-2.5 text-center text-white rounded-xl text-sm font-bold mt-3 shadow-md transition-all active:scale-[0.98]",
              pathname === "/signup"
                ? "bg-orange-600"
                : "bg-orange-500 hover:bg-orange-600"
            )}
          >
            Sign Up
          </Link>
        </div>
      </aside>

      {/* Global Navbar Search */}
      <NavbarSearch
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        restoreFocusTo={searchTriggerRef.current}
      />
    </>
  );
}
