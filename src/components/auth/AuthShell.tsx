import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Coffee, ShoppingBag, Compass, Users, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";
import styles from "@/components/auth/auth.module.css";

interface AuthShellProps {
  mode: "login" | "signup" | "recovery";
  title: string;
  subtitle: string;
  badgeLabel?: string;
  children: React.ReactNode;
}

const LIFESTYLE_HIGHLIGHTS = [
  {
    icon: Coffee,
    label: "Cafe Visits",
    meta: "Coffee chats & brunch spots",
  },
  {
    icon: ShoppingBag,
    label: "Shopping Trips",
    meta: "Local markets & mall outings",
  },
  {
    icon: Compass,
    label: "City Exploration",
    meta: "Heritage walks & weekend gems",
  },
  {
    icon: Users,
    label: "Trusted Companions",
    meta: "Friendly, verified city buddies",
  },
];

export function BindaasBuddyMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-2xl border border-orange-600/20 bg-gradient-to-b from-orange-400 to-orange-600 text-white shadow-[0_8px_18px_-4px_rgba(249,115,22,0.42),inset_0_1px_0_rgba(255,255,255,0.35)]",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-white drop-shadow-sm"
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
  );
}

export function AuthShell({
  mode,
  title,
  subtitle,
  badgeLabel = "BindaasBuddy Community",
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="relative flex-1 flex items-center justify-center bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-14 overflow-hidden">
        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: BindaasBuddy Branding & Soft 3D Lifestyle Visuals */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4 text-center lg:text-left">
              <Link
                href="/"
                className="inline-flex items-center gap-3 group focus:outline-none"
              >
                <BindaasBuddyMark className="h-10 w-10 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105" />
                <div className="flex flex-col text-left">
                  <div className="flex items-baseline tracking-tight">
                    <span className="text-2xl font-black text-gray-900">Bindaas</span>
                    <span className="text-2xl font-black text-orange-500">Buddy</span>
                  </div>
                  <span className="text-[11px] font-semibold text-gray-500 -mt-0.5">
                    Your City &amp; Activity Partner
                  </span>
                </div>
              </Link>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 leading-tight">
                Explore your city with friendly, verified companions.
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-md mx-auto lg:mx-0">
                Find reliable activity partners for cafe visits, local shopping, heritage walks, and everyday city plans in safe public spaces.
              </p>
            </div>

            {/* Soft 3D Framed Lifestyle Photo Card with Floating Badges (Desktop) */}
            <div className="hidden lg:block relative pt-3 pb-2">
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-1 -left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-gray-200/90 bg-white/95 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-gray-800 shadow-[0_12px_24px_-6px_rgba(17,24,39,0.12),0_4px_10px_-2px_rgba(249,115,22,0.14)]",
                  styles.floatSlow
                )}
              >
                <Coffee className="h-3.5 w-3.5 text-orange-500" />
                <span>Cafe Visits</span>
              </div>

              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -bottom-1 -right-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-gray-200/90 bg-white/95 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-gray-800 shadow-[0_12px_24px_-6px_rgba(17,24,39,0.12),0_4px_10px_-2px_rgba(17,24,39,0.06)]",
                  styles.floatDelayed
                )}
              >
                <Compass className="h-3.5 w-3.5 text-orange-500" />
                <span>City Exploration</span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-[0_18px_38px_-14px_rgba(17,24,39,0.16),0_6px_14px_-6px_rgba(17,24,39,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_46px_-14px_rgba(249,115,22,0.18),0_10px_20px_-8px_rgba(17,24,39,0.1)]">
                <div className="relative h-44 w-full">
                  <Image
                    src="/images/city-exploration.jpg"
                    alt="Friends exploring city heritage and local culture together"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-gray-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                    <div>
                      <p className="text-xs font-bold">Public Meetups Only</p>
                      <p className="text-[11px] text-white/90">
                        Cafes, markets, cultural walks &amp; events
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-orange-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Soft 3D Lifestyle Category Grid (Desktop & Tablet) */}
            <div className="hidden sm:grid grid-cols-2 gap-3.5">
              {LIFESTYLE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-gray-200/90 bg-white p-3.5 shadow-[0_8px_20px_-8px_rgba(17,24,39,0.1),0_2px_6px_-2px_rgba(17,24,39,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-[0_14px_28px_-8px_rgba(249,115,22,0.18),0_6px_12px_-4px_rgba(17,24,39,0.06)]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-orange-200/80 bg-gradient-to-b from-orange-50 to-orange-100/70 text-orange-500 shadow-inner">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-gray-500 truncate mt-0.5">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trust Note */}
            <div className="hidden lg:flex items-center gap-2.5 text-xs font-medium text-gray-600">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-orange-200/80 bg-orange-50 text-orange-500 shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>A friendly activity companion marketplace — strictly platonic and community-first.</span>
            </div>
          </div>

          {/* Right Column: Soft 3D Layered White Form Card */}
          <div className="lg:col-span-7 w-full max-w-md mx-auto lg:max-w-lg">
            <div className="relative">
              {/* Soft 3D Layered Backplate */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 translate-x-2 translate-y-2 rounded-3xl border border-gray-200/75 bg-gradient-to-br from-orange-50/75 via-white to-gray-50/90 shadow-[0_18px_40px_-14px_rgba(249,115,22,0.12)]"
              />

              {/* Primary White Soft-3D Form Card */}
              <div
                className={cn(
                  "relative rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-8 lg:p-10",
                  styles.card3d,
                  styles.cardEnter
                )}
              >
                {/* Interactive Mode Switcher for Login <-> Signup Navigation */}
                {mode !== "recovery" && (
                  <div
                    role="navigation"
                    aria-label="Authentication pages"
                    className="mb-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-gray-200/90 bg-gray-100/75 p-1 shadow-inner"
                  >
                    <Link
                      href="/login"
                      aria-current={mode === "login" ? "page" : undefined}
                      className={cn(
                        "rounded-xl py-2 text-center text-xs sm:text-sm font-bold transition-all duration-200",
                        mode === "login"
                          ? "border border-orange-500/30 bg-gradient-to-b from-orange-400 to-orange-600 text-white shadow-[0_6px_14px_-3px_rgba(249,115,22,0.42),inset_0_1px_0_rgba(255,255,255,0.28)]"
                          : "border border-transparent text-gray-600 hover:bg-white/80 hover:text-gray-900"
                      )}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      aria-current={mode === "signup" ? "page" : undefined}
                      className={cn(
                        "rounded-xl py-2 text-center text-xs sm:text-sm font-bold transition-all duration-200",
                        mode === "signup"
                          ? "border border-orange-500/30 bg-gradient-to-b from-orange-400 to-orange-600 text-white shadow-[0_6px_14px_-3px_rgba(249,115,22,0.42),inset_0_1px_0_rgba(255,255,255,0.28)]"
                          : "border border-transparent text-gray-600 hover:bg-white/80 hover:text-gray-900"
                      )}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}

                <div className="mb-6 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-orange-50/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-600 shadow-sm">
                    <Users className="h-3 w-3" aria-hidden="true" />
                    <span>{badgeLabel}</span>
                  </div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-gray-950 pt-1">
                    {title}
                  </h2>
                  <p className="text-sm text-gray-600">{subtitle}</p>
                </div>

                {children}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
