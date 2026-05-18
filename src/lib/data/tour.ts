import {
  pickupTours,
  recommendedTours,
  topRatedTours,
  leisureTours,
  lastMinuteDeals,
  sidebarTopRated,
} from '@/lib/data/homepage';

export interface TourData {
  title: string;
  duration?: string;
  price: string;
  rating?: string;
  reviews?: number | string;
  image: string;
  discount?: string;
}

const HOME_TOUR_SECTIONS: (() => TourData[])[] = [
  () => pickupTours,
  () => recommendedTours,
  () => topRatedTours,
  () => leisureTours,
  () => lastMinuteDeals,
  () => sidebarTopRated,
];

const SECTION_SIMILAR_BADGE = ["duration", "duration", "duration", "duration", "deal", "new"];

export function getAllTours(): TourData[] {
  return [
    ...pickupTours,
    ...recommendedTours,
    ...topRatedTours,
    ...leisureTours,
    ...lastMinuteDeals,
  ];
}

export function getTourByTitle(title: string): TourData | undefined {
  const trimmed = String(title ?? "").trim();
  if (!trimmed) return undefined;

  const allTours = getAllTours();
  const exact = allTours.find((tour) => tour.title === trimmed);
  if (exact) return exact;

  let decoded = trimmed;
  try {
    decoded = decodeURIComponent(trimmed);
  } catch {
    decoded = trimmed;
  }
  if (decoded !== trimmed) {
    return allTours.find((tour) => tour.title === decoded);
  }
  return undefined;
}

interface MixedTour extends TourData {
  similarExperienceBadge: string;
}

function normalizeTourForSimilar(raw: TourData): TourData {
  const fromCat = getTourByTitle(raw.title);
  const merged = fromCat ? { ...fromCat, ...raw } : { ...raw };
  return {
    ...merged,
    duration: merged.duration ?? "Flexible",
    rating: merged.rating ?? "4.8",
    reviews: merged.reviews ?? 120,
  };
}

export function getMixedHomeSectionToursForSimilar({ excludeTitle, limit = 16 }: { excludeTitle?: string; limit?: number } = {}): MixedTour[] {
  const excludeNorm = String(excludeTitle ?? "").trim();
  const sections = HOME_TOUR_SECTIONS.map((get) =>
    get().filter((t) => t && t.title && t.title !== excludeNorm),
  );
  const cursors = sections.map(() => 0);
  const used = new Set<string>();
  const out: MixedTour[] = [];

  const takeNext = (sectionIndex: number): TourData | null => {
    const arr = sections[sectionIndex];
    while (cursors[sectionIndex] < arr.length) {
      const t = arr[cursors[sectionIndex]++];
      if (!used.has(t.title)) {
        used.add(t.title);
        return t;
      }
    }
    return null;
  };

  while (out.length < limit) {
    let progressed = false;
    for (let si = 0; si < sections.length; si++) {
      const next = takeNext(si);
      if (next) {
        out.push({
          ...normalizeTourForSimilar(next),
          similarExperienceBadge: SECTION_SIMILAR_BADGE[si] ?? "duration",
        });
        progressed = true;
        if (out.length >= limit) break;
      }
    }
    if (!progressed) break;
  }

  return out;
}