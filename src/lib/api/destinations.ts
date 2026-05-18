import { apiRequest, unwrap } from './client';

const endpoints = {
  destinations: {
    list: '/destinations',
    detail: (slug: string) => `/destinations/${slug}`,
  },
};

interface DestinationApiResponse {
  id: string;
  title?: string;
  name?: string;
  slug?: string;
  tours?: string;
  tourCount?: string;
  image?: string;
  images?: unknown[];
}

function mapDestination(dest: unknown): { id: string; title: string; slug: string; tours: string; image: string } {
  const d = dest as DestinationApiResponse;
  const imgs = d.images as unknown[] | undefined;
  return {
    id: d.id,
    title: d.title || d.name || 'Unknown Destination',
    slug: d.slug || d.id,
    tours: d.tours || d.tourCount || '0 tours',
    image: d.image || (imgs?.[0] as string) || '/assets/images/hero_pic.jpg',
  };
}

/**
 * Fetch all destinations
 */
export async function getDestinations() {
  try {
    const response = await apiRequest(endpoints.destinations.list, {
      method: 'GET',
    });
    
    const data = unwrap(response);
    const destinations = Array.isArray(data) ? data : ((data as Record<string, unknown>)?.destinations as unknown[]) || [];
    
    return destinations.map(mapDestination);
  } catch (error) {
    console.error('Error fetching destinations:', error);
    return [];
  }
}

/**
 * Fetch a single destination by slug
 */
export async function getDestinationBySlug(slug: string) {
  try {
    const response = await apiRequest(endpoints.destinations.detail(slug), {
      method: 'GET',
    });
    
    const data = unwrap(response) as Record<string, unknown> | null;
    if (!data) return null;
    
    return mapDestination(data);
  } catch (error) {
    console.error('Error fetching destination:', error);
    return null;
  }
}