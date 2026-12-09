import { Experience } from "@/types/experience";

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-cafe-hangout",
    slug: "cafe-and-hangout",
    title: "Cafe & Hangout",
    price: 499,
    priceUnit: "person",
    location: "C-Scheme & Civil Lines, Jaipur",
    category: "cafe",
    iconType: "cafe",
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80",
    tagline: "Artisan coffee, pleasant ambient music & deep conversations",
    duration: "2 - 3 Hours",
    groupSize: "2 - 5 Buddies",
    highlights: [
      "Visit 2 charming boutique cafes in Jaipur",
      "Specialty coffee & local dessert tasting",
      "Ice-breaker conversational card games",
      "Relaxed, welcoming companion host"
    ],
    included: ["First beverage & pastry", "Curated venue table booking", "Companion hosting"]
  },
  {
    id: "exp-city-exploration",
    slug: "city-exploration",
    title: "City Exploration",
    price: 599,
    priceUnit: "person",
    location: "Amer Fort & Old Pink City, Jaipur",
    category: "heritage",
    iconType: "location",
    image: "/images/city-exploration.jpg",
    tagline: "Uncover hidden courtyards, bazaars and palace secrets",
    duration: "3.5 Hours",
    groupSize: "2 - 6 Buddies",
    highlights: [
      "Guided stroll through old heritage lanes",
      "Photogenic secret spots overlooking the palace",
      "Famous lassi & traditional street food stops",
      "Engaging historical anecdotes & folklore"
    ],
    included: ["Heritage walk guidance", "Local street treats", "Photography assistance"]
  },
  {
    id: "exp-fun-games",
    slug: "fun-and-games",
    title: "Fun & Games",
    price: 699,
    priceUnit: "person",
    location: "Malviya Nagar, Jaipur",
    category: "games",
    iconType: "game",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
    tagline: "Arcades, bowling, board games & team laughter",
    duration: "2.5 Hours",
    groupSize: "3 - 8 Buddies",
    highlights: [
      "Friendly bowling face-off with score tracking",
      "Retro arcade machines & multiplayer air hockey",
      "Modern board games session over shakes",
      "Fun penalty challenges & winner prizes"
    ],
    included: ["Bowling lane access & shoe rental", "Arcade gaming card", "Light refreshments"]
  },
  {
    id: "exp-adventure",
    slug: "adventure",
    title: "Adventure",
    price: 799,
    priceUnit: "person",
    location: "Nahargarh Hills & Aravalis, Jaipur",
    category: "adventure",
    iconType: "adventure",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80",
    tagline: "Sunrise ridge hikes, scenic view points & trail thrills",
    duration: "4 Hours",
    groupSize: "3 - 10 Buddies",
    highlights: [
      "Scenic ridge trail through the ancient Aravalis",
      "Panoramic hilltop views of entire Jaipur cityscape",
      "Bird-watching & wildlife nature photography",
      "Summit group tea & energizing breakfast"
    ],
    included: ["Experienced trail companion", "Trail hydration & snacks", "First-aid & safety brief"]
  }
];
