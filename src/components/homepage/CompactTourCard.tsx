'use client';

import { Heart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";

interface CompactTourCardProps {
  title: string;
  duration: string;
  price: string;
  rating: string;
  reviews: string;
  image: string;
  discount?: string;
  locale?: string;
  badge?: "duration" | "new";
}

export function CompactTourCard({
  title,
  duration,
  price,
  rating,
  reviews,
  image,
  discount,
  locale = "en",
  badge = "duration",
}: CompactTourCardProps) {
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

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endPointerGesture}
      onPointerCancel={endPointerGesture}
      className="group relative contain-none touch-manipulation overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-md"
    >
      {/* Vertical Image */}
      <div className="relative z-0 h-32 overflow-hidden bg-slate-100">
        <Image
          src={image}
          alt=""
          aria-hidden={true}
          fill
          className="object-cover object-center transition duration-500 group-hover:scale-105"
          sizes="(max-width: 430px) 100vw, 215px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {badge === "new" ? (
          <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold text-slate-900 shadow-sm backdrop-blur-sm">
            New
          </span>
        ) : (
          <span className="pointer-events-none absolute left-2 top-2 rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-slate-900 shadow-sm backdrop-blur-sm">
            {duration}
          </span>
        )}
      </div>

      {/* Vertical Content */}
      <div className="relative z-0 p-2.5">
        <h3
          className="line-clamp-2 min-h-[2.4em] font-bold leading-tight tracking-tight text-slate-900"
          style={{ fontSize: 'clamp(0.875rem, 0.7vw + 0.5rem, 0.9375rem)' }}
        >
          {title}
        </h3>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-amber-500">
            <Star className="size-3 fill-current" />
            <span className="text-[12px] font-semibold text-slate-900">{rating}</span>
            <span className="text-[11px] text-slate-500">({reviews})</span>
          </div>

          <div className="text-right">
            <p className="text-[11px] leading-none text-slate-500">From</p>
            <p className="text-[14px] font-bold leading-tight text-slate-900">
              {price}
            </p>
          </div>
        </div>
      </div>

      <Link
        href={detailHref}
        onClick={handleDetailLinkClick}
        aria-label={`View details: ${title}`}
        className="absolute inset-0 z-[5] rounded-lg outline-none ring-inset xl:focus-visible:ring-2 xl:focus-visible:ring-slate-400"
      />
      
      <button
        type="button"
        onClick={handleHeartClick}
        className="absolute right-2 top-2 z-[10] grid size-6 place-items-center rounded-full bg-white/95 text-slate-700 shadow-sm backdrop-blur-sm transition hover:scale-110 hover:bg-white"
      >
        <Heart
          className={`size-3 transition-colors ${
            isFavorited ? 'fill-[color:var(--brand-green)] text-[color:var(--brand-green)]' : ''
          }`}
        />
      </button>
    </div>
  );
}
