import { Tour } from '@/types/tour';
import { apiRequest, unwrap } from './client';

const endpoints = {
  tours: {
    list: '/tours',
    featured: '/tours/featured',
    deals: '/tours/deals',
    search: '/tours/search',
    detail: (slug: string) => `/tours/${slug}`,
  },
};

interface TourApiResponse {
  id: string;
  title?: string;
  name?: string;
  slug?: string;
  duration?: string;
  price?: number;
  rating?: number;
  reviewCount?: number;
  reviews?: { length: number };
  image?: string;
  images?: unknown[];
  discount?: string;
  category?: string;
  location?: string;
  city?: string;
  country?: string;
  description?: string;
}

function mapTour(tour: unknown): Tour {
  const t = tour as TourApiResponse;
  const imgs = t.images as unknown[] | undefined;
  return {
    id: t.id,
    title: t.title || t.name || 'Untitled Tour',
    slug: t.slug || t.id,
    duration: t.duration || '1 day',
    price: t.price || 0,
    formattedPrice: t.price ? `$${t.price}` : 'Price on request',
    rating: t.rating || 4.5,
    reviewCount: t.reviewCount || t.reviews?.length || 0,
    image: t.image || (imgs?.[0] as string) || '/assets/images/hero_pic.jpg',
    discount: t.discount,
    category: t.category,
    location: t.location || t.city || t.country,
    description: t.description,
  };
}

/**
 * Fetch all tours
 */
export async function getTours(): Promise<Tour[]> {
  try {
    const response = await apiRequest(endpoints.tours.list, {
      method: 'GET',
    });
    
    const data = unwrap(response);
    const tours = Array.isArray(data) ? data : ((data as Record<string, unknown>)?.tours as unknown[]) || [];
    
    return tours.map(mapTour);
  } catch (error) {
    console.error('Error fetching tours:', error);
    return [];
  }
}

/**
 * Fetch featured tours
 */
export async function getFeaturedTours(): Promise<Tour[]> {
  try {
    const response = await apiRequest(endpoints.tours.featured, {
      method: 'GET',
    });
    
    const data = unwrap(response);
    const tours = Array.isArray(data) ? data : ((data as Record<string, unknown>)?.tours as unknown[]) || [];
    
    return tours.map(mapTour);
  } catch (error) {
    console.error('Error fetching featured tours:', error);
    return [];
  }
}

/**
 * Fetch tour deals
 */
export async function getTourDeals(): Promise<Tour[]> {
  try {
    const response = await apiRequest(endpoints.tours.deals, {
      method: 'GET',
    });
    
    const data = unwrap(response);
    const tours = Array.isArray(data) ? data : ((data as Record<string, unknown>)?.tours as unknown[]) || [];
    
    return tours.map(mapTour);
  } catch (error) {
    console.error('Error fetching tour deals:', error);
    return [];
  }
}

/**
 * Fetch a single tour by slug
 */
export async function getTourBySlug(slug: string): Promise<Tour | null> {
  try {
    const response = await apiRequest(endpoints.tours.detail(slug), {
      method: 'GET',
    });
    
    const data = unwrap(response) as Record<string, unknown> | null;
    if (!data) return null;
    
    return mapTour(data);
  } catch (error) {
    console.error('Error fetching tour:', error);
    return null;
  }
}

/**
 * Search tours
 */
export async function searchTours(query: string): Promise<Tour[]> {
  try {
    const response = await apiRequest(`${endpoints.tours.search}?q=${encodeURIComponent(query)}`, {
      method: 'GET',
    });
    
    const data = unwrap(response);
    const tours = Array.isArray(data) ? data : ((data as Record<string, unknown>)?.tours as unknown[]) || [];
    
    return tours.map(mapTour);
  } catch (error) {
    console.error('Error searching tours:', error);
    return [];
  }
}