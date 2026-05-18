// types/tour.ts

export interface Tour {
  id: string;
  title: string;
  slug: string;
  duration: string;
  price: number;
  formattedPrice: string;
  rating: number;
  reviewCount: number;
  image: string;
  discount?: string;
  category?: string;
  location?: string;
  description?: string;
}

export interface DetailedTour extends Tour {
  description: string;
  highlights: string[];
  itinerary: ItineraryItem[];
  inclusions: Inclusion[];
  exclusions: Inclusion[];
  startDates: string[];
  maxGroupSize: number;
  languages: string[];
  images: string[];
  transferInfo?: string;
  summaryTags?: string[];
}

export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

export interface Inclusion {
  title: string;
  description: string;
}

export interface DealTour {
  id: string;
  title: string;
  slug: string;
  oldPrice: string;
  price: string;
  discount: string;
  countdown: string;
  image: string;
  duration: string;
}

export interface SimilarExperienceTour extends Tour {
  similarExperienceBadge?: 'duration' | 'deal' | 'new';
}

export interface Destination {
  id: string;
  title: string;
  slug: string;
  tours: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  tag: string;
  date: string;
  rating: number;
  text: string;
  photos?: string[];
}

export interface ReviewBreakdownItem {
  label: string;
  stars: number;
  count: number;
  percentage: number;
}

export interface PeopleReview {
  id: string;
  title: string;
  image: string;
  author: string;
  headline: string;
  body: string;
  fullText: string;
}

export interface TourFilters {
  category?: string;
  priceRange?: [number, number];
  duration?: string;
  rating?: number;
  location?: string;
}
