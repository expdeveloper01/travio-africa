'use client';

import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";

interface SidebarDealCardProps {
  title: string;
  oldPrice: string;
  price: string;
  discount: string;
  countdown: string;
  image: string;
  locale?: string;
}

export function SidebarDealCard({
  title,
  oldPrice,
  price,
  discount,
  countdown,
  image,
  locale = "en",
}: SidebarDealCardProps) {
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
      className="relative contain-none touch-manipulation overflow-hidden rounded-[14px] border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition duration-300 xl:hover:-translate-y-1 xl:hover:shadow-none xl:active:scale-95 xl:active:shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
    >
      <div className="relative z-0 h-36 overflow-hidden">
        <Image
          src={image}
          alt=""
          aria-hidden={true}
          fill
          className="object-cover transition duration-500 xl:hover:scale-105"
          sizes="(max-width: 430px) 100vw, 215px"
        />
        <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-red-500 px-2 py-1 text-[11px] font-bold text-white xl:text-[10px]">
          {discount}
        </span>
      </div>
      
      <div className="relative z-0 p-4 xl:p-3.5">
        <p className="line-clamp-2 text-[15px] font-semibold leading-tight text-slate-900 xl:text-[14px]">
          {title}
        </p>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[9px] font-medium uppercase tracking-wide text-slate-500">From</span>
            <div className="flex flex-wrap items-baseline gap-1">
              <span className="text-[8px] text-slate-400 line-through decoration-slate-300">
                {oldPrice}
              </span>
              <span
                className="font-bold text-[color:var(--brand-green)]"
                style={{ fontSize: 'clamp(0.625rem, 0.6vw + 0.2rem, 0.6875rem)' }}
              >
                {price}
              </span>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-orange-200/50 bg-gradient-to-r from-orange-50 to-red-50 px-2 py-0.5">
            <svg className="size-2.5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <span className="whitespace-nowrap text-[9px] font-semibold text-orange-600">
              {countdown}
            </span>
          </div>
        </div>
      </div>

      <Link
        href={detailHref}
        onClick={handleDetailLinkClick}
        aria-label={`View details: ${title}`}
        className="absolute inset-0 z-[5] rounded-[14px] outline-none ring-inset xl:focus-visible:ring-2 xl:focus-visible:ring-slate-400"
      />
      
      <button
        type="button"
        onClick={handleHeartClick}
        className="absolute right-2 top-2 z-[10] grid size-6 place-items-center rounded-full bg-white/88 text-slate-700 shadow-sm backdrop-blur transition xl:hover:scale-110 xl:hover:bg-white"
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
