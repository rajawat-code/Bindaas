"use client";

import React, { useState } from "react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BuddyCard } from "@/components/home/BuddyCard";
import { BecomeBuddyCard } from "@/components/home/BecomeBuddyCard";
import { BuddyModal } from "@/components/home/BuddyModal";
import { BUDDIES } from "@/data/buddies";
import { Buddy } from "@/types/buddy";

export function BuddySection() {
  const [selectedBuddy, setSelectedBuddy] = useState<Buddy | null>(null);

  return (
    <section id="buddies" className="py-12 sm:py-16 bg-[#FAF8F5]">
      <Container size="wide">
        <SectionHeading
          title="Meet Your Next Buddy"
          actionText="View All Buddies"
          actionHref="/buddies"
        />

        {/* 5-Column Responsive Grid: 4 Buddy Profile Cards + 1 Become a Buddy CTA Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6 items-stretch">
          {BUDDIES.map((buddy) => (
            <BuddyCard
              key={buddy.id}
              buddy={buddy}
              onSelect={setSelectedBuddy}
            />
          ))}

          {/* Fifth Item: Become a Buddy CTA Card */}
          <BecomeBuddyCard />
        </div>

        {/* Prototype Transparency Notice */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 font-medium">
            * Demonstration profiles and sample reviews shown for client prototype presentation.
          </p>
        </div>
      </Container>

      <BuddyModal
        buddy={selectedBuddy}
        onClose={() => setSelectedBuddy(null)}
      />
    </section>
  );
}

