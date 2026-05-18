'use client';

import { Heart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";

interface TourCardProps {
  title: string;
  duration: string;
  price: string;
  rating: string;
  reviews: number;
  image: string;
  discount?: string;
  locale?: string;
  variant?: "default" | "allTours";
  badge?: "duration" | "new";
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
  variant = "default",
  badge = "duration",
}: TourCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  
  const panRef = useRef({
    active: false,
    originX: 0,
    originY: 0,
    maxAbsDx: 0,
    maxAbsDy: 0,
  });
  const lastGestureWasPanRef = useRef(false);

  const resetPanTracking = () => {
    panRef.current = {
      active: false,
      originX: 0,
      originY: 0,
      maxAbsDx: 0,
      maxAbsDy: 0,
    };
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== undefined && e.button !== 0) return;
    panRef.current = {
      active: true,
      originX: e.clientX,
      originY: e.clientY,
      maxAbsDx: 0,
      maxAbsDy: 0,
    };
    lastGestureWasPanRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!panRef.current.active) return;
    const dx = Math.abs(e.clientX - panRef.current.originX);
    const dy = Math.abs(e.clientY - panRef.current.originY);
    panRef.current.maxAbsDx = Math.max(panRef.current.maxAbsDx, dx);
    panRef.current.maxAbsDy = Math.max(panRef.current.maxAbsDy, dy);
  };

  const endPointerGesture = () => {
    if (!panRef.current.active) return;
    const { maxAbsDx, maxAbsDy } = panRef.current;
    resetPanTracking();
    const PAN_MIN_PX = 20;
    const HORIZONTAL_DOMINANCE = 1.35;
    lastGestureWasPanRef.current =
      maxAbsDx >= PAN_MIN_PX && maxAbsDx > maxAbsDy * HORIZONTAL_DOMINANCE;
  };

  const handleDetailLinkClick = (e: React.MouseEvent) => {
    if (lastGestureWasPanRef.current) {
      e.preventDefault();
      lastGestureWasPanRef.current = false;
    }
  };

  const detailHref = `/${locale}/tours/${encodeURIComponent(title)}`;
  
  const imageHeightClass =
    variant === "allTours" ? "h-[10.25rem] xl:h-[11.1rem]" : "h-40 xl:h-44";

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endPointerGesture}
      onPointerCancel={endPointerGesture}
      className="group relative contain-none touch-manipulation overflow-hidden rounded-b-[12px] border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition duration-300 xl:hover:-translate-y-0.5 xl:hover:shadow-none xl:active:scale-95 xl:active:shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
    >
      <div className={`relative z-0 ${imageHeightClass} overflow-hidden bg-slate-100`}>
        <Image
          src={image}
          alt=""
          aria-hidden={true}
          fill
          className="object-cover object-center transition duration-500 xl:group-hover:scale-105"
          sizes="280px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
        
        {badge === "new" ? (
          <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-white/95 px-2 py-1 text-[11px] font-bold text-slate-900 shadow-sm backdrop-blur-sm xl:text-[10px]">
            New
          </span>
        ) : (
          <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] font-bold text-white shadow-sm xl:text-[10px]">
            {duration}
          </span>
        )}
        
        {discount && (
          <span className="pointer-events-none absolute left-2 bottom-2 rounded-md bg-red-500 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
            {discount}
          </span>
        )}
      </div>
      
      <div className={variant === "allTours" ? "relative z-0 p-[0.85rem] xl:p-[0.85rem]" : "relative z-0 p-4 xl:p-4"}>
        <p
          className="line-clamp-2 font-bold leading-tight tracking-tight text-slate-900"
          style={{ fontSize: variant === "allTours" ? 'clamp(0.9375rem, 0.8vw + 0.5rem, 1rem)' : 'clamp(0.875rem, 0.7vw + 0.5rem, 0.9375rem)' }}
        >
          {title}
        </p>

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

      <Link
        href={detailHref}
        onClick={handleDetailLinkClick}
        aria-label={`View details: ${title}`}
        className="absolute inset-0 z-[5] rounded-b-[12px] outline-none ring-inset xl:focus-visible:ring-2 xl:focus-visible:ring-slate-400"
      />
      
      <button
        type="button"
        onClick={handleHeartClick}
        className="absolute right-2 top-2 z-[10] grid h-7 w-7 place-items-center rounded-full bg-white/88 text-slate-700 shadow-sm backdrop-blur transition xl:hover:bg-white xl:hover:scale-110"
      >
        <Heart
          className={`h-3.5 w-3.5 transition-colors ${
            isFavorited ? 'fill-[color:var(--brand-green)] text-[color:var(--brand-green)]' : ''
          }`}
        />
      </button>
    </div>
  );
}
