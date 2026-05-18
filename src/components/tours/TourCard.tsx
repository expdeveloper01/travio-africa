'use client';

import { Heart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface TourCardProps {
  title: string;
  duration: string;
  price: string;
  rating: string;
  reviews: number;
  image: string;
  discount?: string;
  locale?: string;
}

export function TourCard({
  title,
  duration,
  price,
  rating,
  reviews,
  image,
  discount,
  locale = "en",
}: TourCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const detailHref = `/${locale}/tours/${encodeURIComponent(title)}`;

  return (
    <Link
      href={detailHref}
      className="group relative block w-[280px] min-w-[280px] shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Image Container */}
      <div className="relative h-40 xl:h-44 overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-center transition duration-500 group-hover:scale-105"
          sizes="280px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
        
        {/* Duration Badge */}
        <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] font-bold text-white shadow-sm">
          {duration}
        </span>
        
        {/* Discount Badge */}
        {discount && (
          <span className="pointer-events-none absolute left-2 bottom-2 rounded-md bg-red-500 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
            {discount}
          </span>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={handleHeartClick}
          className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-slate-600 shadow-sm transition hover:scale-110 hover:bg-white hover:text-red-500"
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`h-4 w-4 transition ${isFavorited ? "fill-red-500 text-red-500" : ""}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="relative p-4">
        <h3
          className="line-clamp-2 font-bold leading-tight tracking-tight text-slate-900"
          style={{ fontSize: 'clamp(0.875rem, 0.7vw + 0.5rem, 0.9375rem)' }}
        >
          {title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-slate-700">{rating}</span>
          </div>
          <span className="text-[11px] text-slate-500">({reviews})</span>
        </div>

        <p className="mt-2 text-sm font-bold text-[color:var(--brand-green)]">
          From {price}
        </p>
      </div>
    </Link>
  );
}
