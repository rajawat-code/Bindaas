import React from "react";
import { ShieldCheck, Users, Zap, Heart } from "lucide-react";
import { Container } from "@/components/shared/Container";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Safe & Trusted",
    description: "Verified Buddies",
  },
  {
    icon: Users,
    title: "Real People",
    description: "Real Experiences",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Quick & Easy",
  },
  {
    icon: Heart,
    title: "Make New Friends",
    description: "Build Connections",
  },
];

export function TrustBadges() {
  return (
    <section className="bg-gradient-to-r from-[#FFF9F3] via-[#FFF5EC] to-[#FFF9F3] border-y border-orange-100/70 py-6 sm:py-7">
      <Container size="wide">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center">
          {TRUST_ITEMS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3.5 group cursor-default"
              >
                {/* Warm Icon Container */}
                <div className="w-11 h-11 rounded-2xl bg-orange-100/80 text-orange-600 flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <IconComponent className="w-5 h-5 stroke-[2.2]" />
                </div>

                {/* Text Content */}
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-base font-bold text-gray-900 leading-snug group-hover:text-orange-950 transition-colors">
                    {item.title}
                  </span>
                  <span className="text-xs text-gray-500 font-medium leading-tight">
                    {item.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

