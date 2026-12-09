export interface Experience {
  id: string;
  slug: string;
  title: string;
  price: number;
  priceUnit: string;
  location: string;
  image: string;
  category: 'cafe' | 'heritage' | 'games' | 'adventure' | 'general';
  iconType: 'cafe' | 'location' | 'game' | 'adventure';
  tagline?: string;
  duration?: string;
  groupSize?: string;
  highlights?: string[];
  included?: string[];
}
