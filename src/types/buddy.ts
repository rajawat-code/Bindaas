export interface Buddy {
  id: string;
  name: string;
  age: number;
  location: string;
  image: string;
  rating: number;
  reviewCount: number;
  hobbies: string[];
  interests?: string[];
  isOnline: boolean;
  statusText?: string;
  city?: string;
  bio?: string;
  languages: string[];
  badges?: string[];
  experienceCount?: number;
}
