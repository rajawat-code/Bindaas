import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Coffee, ShoppingBag, Compass, Users, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

interface AuthShellProps {
  title: string;
  subtitle: string;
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
      className={`inline-flex items-center justify-center rounded-2xl bg-orange-500 text-white shadow-md shadow-orange-500/25 ${className}`}
      aria-hidden="true"
    >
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
  );
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1 flex items-center justify-center bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: BindaasBuddy Branding & Lifestyle Visuals */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4 text-center lg:text-left">
              <Link
                href="/"
                className="inline-flex items-center gap-3 group focus:outline-none"
              >
                <BindaasBuddyMark className="h-10 w-10 transition-transform duration-200 group-hover:scale-105" />
                <div className="flex flex-col text-left">
                  <div className="flex items-baseline tracking-tight">
                    <span className="text-2xl font-black text-gray-900">Bindaas</span>
                    <span className="text-2xl font-black text-orange-500">Buddy</span>
                  </div>
                  <span className="text-[11px] font-medium text-gray-500 -mt-0.5">
                    Your City &amp; Activity Partner
                  </span>
                </div>
              </Link>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 leading-tight">
                Explore your city with friendly, verified companions.
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-md mx-auto lg:mx-0">
                Find reliable activity partners for cafe visits, local shopping, heritage walks, and everyday city plans in safe public spaces.
              </p>
            </div>

            {/* Subtle Lifestyle Photo Card (Desktop) */}
            <div className="hidden lg:block relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
              <div className="relative h-40 w-full">
                <Image
                  src="/images/city-exploration.jpg"
                  alt="Friends exploring city heritage and local culture together"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/65 via-gray-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-semibold">Public Meetups Only</p>
                    <p className="text-[11px] text-white/85">
                      Cafes, markets, cultural walks &amp; events
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Lifestyle Category Grid (Desktop & Tablet) */}
            <div className="hidden sm:grid grid-cols-2 gap-3">
              {LIFESTYLE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-gray-200/80 bg-white p-3.5 transition-all duration-200 hover:border-orange-200 hover:shadow-sm"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gray-900 truncate">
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
            <div className="hidden lg:flex items-center gap-2.5 text-xs text-gray-500">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>A friendly activity companion marketplace — strictly platonic and community-first.</span>
            </div>
          </div>

          {/* Right Column: White Form Card */}
          <div className="lg:col-span-7 w-full max-w-md mx-auto lg:max-w-lg">
            <div className="rounded-3xl border border-gray-200/90 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)]">
              <div className="mb-7 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-100 bg-orange-50/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                  <Users className="h-3 w-3" aria-hidden="true" />
                  <span>BindaasBuddy Community</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900 pt-1">
                  {title}
                </h2>
                <p className="text-sm text-gray-500">{subtitle}</p>
              </div>

              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
