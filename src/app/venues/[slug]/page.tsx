import { ExperienceDetailClient } from "@/components/experience/ExperienceDetailClient";

export function generateStaticParams() {
  return [
    { slug: "tapri-central" },
    { slug: "wind-view-cafe" },
    { slug: "masala-chowk" },
    { slug: "curious-life-coffee" },
    { slug: "baradari-city-palace" },
    { slug: "gulab-ji-chai" },
  ];
}

interface VenuePageProps {
  params: {
    slug: string;
  };
}

export default function VenueDetailPage({ params }: VenuePageProps) {
  return <ExperienceDetailClient slug={params.slug} />;
}

