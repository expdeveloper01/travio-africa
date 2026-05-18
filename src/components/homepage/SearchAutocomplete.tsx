'use client';

import { MapPin, Clock, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface SearchResult {
  total: number;
  tours: {
    title: string;
    image: string;
    duration: string;
    rating: string;
  }[];
  destinations: {
    title: string;
    image: string;
    tours: string;
  }[];
}

interface SearchAutocompleteProps {
  results: SearchResult;
  onSelect: () => void;
  isVisible: boolean;
  searchQuery: string;
}

export function SearchAutocomplete({
  results,
  onSelect,
  isVisible,
  searchQuery,
}: SearchAutocompleteProps) {
  if (!isVisible || results.total === 0) {
    return null;
  }

  const handleTourClick = () => {
    onSelect();
  };

  const handleDestinationClick = () => {
    onSelect();
  };

  const handleViewAllClick = () => {
    onSelect();
  };

  return (
    <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-[400px] overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
      {results.destinations.length > 0 && (
        <div className="border-b border-slate-100">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Destinations
          </div>
          {results.destinations.map((destination, index) => (
            <button
              key={`dest-${index}`}
              onClick={handleDestinationClick}
              className="flex w-full items-center gap-3 px-3 py-2.5 transition hover:bg-slate-50"
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded bg-slate-100">
                <Image
                  src={destination.image}
                  alt={destination.title}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {destination.title}
                </p>
                <p className="text-xs text-slate-500">{destination.tours}</p>
              </div>
              <MapPin className="size-4 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      )}

      {results.tours.length > 0 && (
        <div>
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Tours & Experiences
          </div>
          {results.tours.map((tour, index) => (
            <button
              key={`tour-${index}`}
              onClick={handleTourClick}
              className="flex w-full items-center gap-3 px-3 py-2.5 transition hover:bg-slate-50"
            >
              <div className="h-12 w-16 shrink-0 overflow-hidden rounded bg-slate-100">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  width={64}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-medium text-slate-900">
                  {tour.title}
                </p>
                <div className="mt-0.5 flex items-center gap-2">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="size-3" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-amber-500">
                    <Star className="size-3 fill-current" />
                    <span className="text-slate-900">{tour.rating}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <button
        onClick={handleViewAllClick}
        className="w-full border-t border-slate-100 px-3 py-2.5 text-sm font-medium text-[color:var(--brand-green)] transition hover:bg-slate-50"
      >
        View all results ({results.total})
      </button>
    </div>
  );
}