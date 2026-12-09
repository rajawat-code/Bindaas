import React from "react";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Heart, Compass, ShieldCheck, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1E1E1E] text-gray-300 pt-16 pb-12 border-t border-gray-800 print:hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-gray-800">
          
          {/* Brand Info (2 cols on large) */}
          <div className="lg:col-span-2 flex flex-col">
            <Link href="/" className="flex items-center gap-3 group mb-4">
              <div className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/25 flex-shrink-0">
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
                  <span className="text-xl font-black text-white">Bindaas</span>
                  <span className="text-xl font-black text-orange-500">Buddy</span>
                </div>
                <span className="text-[11px] font-medium text-gray-400 -mt-0.5">
                  Your City &amp; Activity Partner
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-400 max-w-sm leading-relaxed mb-6">
              BindaasBuddy connects you with enthusiastic local companions and exciting experiences around your city. Never explore alone again.
            </p>

            {/* Platform Prototype Disclaimer */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-800/80 border border-gray-700/60 text-xs text-orange-400 w-fit">
              <ShieldCheck className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <span>Client Prototype &bull; Jaipur, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-orange-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/explore?city=Jaipur" className="hover:text-orange-400 transition-colors">
                  Explore Experiences
                </Link>
              </li>
              <li>
                <Link href="#buddies" className="hover:text-orange-400 transition-colors">
                  Find Buddies
                </Link>
              </li>
              <li>
                <Link href="/become-a-buddy" className="hover:text-orange-400 transition-colors">
                  Become a Buddy
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-orange-400 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Activities */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Experiences
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/explore?activity=Cafe" className="hover:text-orange-400 transition-colors">
                  Cafe &amp; Hangouts
                </Link>
              </li>
              <li>
                <Link href="/explore?activity=CityExploration" className="hover:text-orange-400 transition-colors">
                  City Exploration
                </Link>
              </li>
              <li>
                <Link href="/explore?activity=FunGames" className="hover:text-orange-400 transition-colors">
                  Fun &amp; Games
                </Link>
              </li>
              <li>
                <Link href="/explore?activity=Adventure" className="hover:text-orange-400 transition-colors">
                  Adventure &amp; Treks
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Community
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="text-gray-400">Trust &amp; Safety Guidelines</span>
              </li>
              <li>
                <Link href="/buddy-code-of-conduct" className="hover:text-orange-400 transition-colors">
                  Buddy Code of Conduct
                </Link>
              </li>
              <li>
                <span className="text-gray-400">Community Support</span>
              </li>
              <li>
                <span className="text-gray-400">FAQ &amp; Help Desk</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            &copy; {currentYear} BindaasBuddy. All rights reserved. Prototype development stage.
          </p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500 inline mx-0.5" />
            <span>for authentic local connections</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

