'use client';

import Image from "next/image";
import Link from "next/link";
import { Star, TrendingUp } from "lucide-react";
import { sidebarTopRated, lastMinuteDeals } from "@/lib/data/homepage";

interface SidebarPanelProps {
  locale?: string;
}

export function SidebarPanel({ locale = "en" }: SidebarPanelProps) {
  return (
    <aside className="space-y-6">
      {/* Top Rated Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          Top Rated
        </h3>
        <div className="space-y-4">
          {sidebarTopRated.slice(0, 4).map((tour, index) => (
            <Link
              key={`${tour.title}-${index}`}
              href={`/${locale}/tours/${encodeURIComponent(tour.title)}`}
              className="group flex gap-3"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover transition group-hover:scale-105"
                  sizes="64px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-[color:var(--brand-green)]">
                  {tour.title}
                </h4>
                <div className="mt-1 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">{tour.rating}</span>
                  <span className="text-xs text-slate-500">({tour.reviews})</span>
                </div>
                <p className="mt-1 text-xs font-bold text-[color:var(--brand-green)]">
                  From {tour.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Last Minute Deals Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
          <TrendingUp className="h-5 w-5 text-red-500" />
          Last Minute Deals
        </h3>
        <div className="space-y-4">
          {lastMinuteDeals.slice(0, 3).map((deal, index) => (
            <Link
              key={`${deal.title}-${index}`}
              href={`/${locale}/tours/${encodeURIComponent(deal.title)}`}
              className="group block"
            >
              <div className="relative h-28 w-full overflow-hidden rounded-lg">
                <Image
                  src={deal.image}
                  alt={deal.title}
                  fill
                  className="object-cover transition group-hover:scale-105"
                  sizes="(max-width: 430px) 100vw, 430px"
                />
                <div className="absolute left-2 top-2 rounded bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                  {deal.discount}
                </div>
              </div>
              <h4 className="mt-2 line-clamp-1 text-sm font-semibold text-slate-900 group-hover:text-[color:var(--brand-green)]">
                {deal.title}
              </h4>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-slate-400 line-through">
                  {deal.oldPrice}
                </span>
                <span className="text-sm font-bold text-[color:var(--brand-green)]">
                  {deal.price}
                </span>
              </div>
              <p className="mt-1 text-xs text-red-500">{deal.countdown}</p>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
