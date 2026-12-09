import React from "react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ExperienceCard } from "@/components/home/ExperienceCard";
import { EXPERIENCES } from "@/data/experiences";

export function ExperienceSection() {
  return (
    <section id="experiences" className="py-12 sm:py-16 bg-[#FAFAF8]">
      <Container size="wide">
        <SectionHeading
          title="Explore Experiences"
          actionText="View All Activities"
          actionHref="/explore?category=all"
        />

        {/* 4 Cards Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {EXPERIENCES.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </Container>
    </section>
  );
}

