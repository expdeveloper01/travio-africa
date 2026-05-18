'use client';

import { useRef } from "react";
import Link from "next/link";
import { CompactTourCard } from "./CompactTourCard";
import { SidebarDealCard } from "./SidebarDealCard";
import { lastMinuteDeals, sidebarTopRated } from "@/lib/data/homepage";

interface SidebarPanelProps {
  locale?: string;
}

function PanelHeading({ title, linkTo }: { title: string; linkTo: string }) {
  return (
    <div className="relative z-30 isolate mb-[0.6375rem] flex items-center justify-between gap-2 md:mb-2.5 xl:mb-3">
      <h3
        className="font-bold leading-[1.15] tracking-tight text-slate-900"
        style={{ fontSize: "clamp(1.2rem, 1.2vw + 0.5rem, 1.375rem)" }}
      >
        {title}
      </h3>
      <Link
        href={linkTo}
        onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
        className="group relative inline-flex min-h-[44px] min-w-[44px] shrink-0 touch-manipulation items-center justify-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-100/90 hover:text-slate-950"
      >
        <span className="relative">
          View All
          <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[color:var(--brand-green)] transition-all duration-300 group-hover:w-full" />
        </span>
      </Link>
    </div>
  );
}

export function SidebarPanel({ locale = "en" }: SidebarPanelProps) {
  const sidebarNewExperiences = [...sidebarTopRated, ...sidebarTopRated.slice(0, 2)];

  return (
    <aside className="space-y-[1.7rem] overflow-hidden md:space-y-6 xl:mt-13 xl:space-y-5">
      {/* Last Minute Deals Card */}
      <div className="overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm">
        <div className="overflow-hidden p-4">
          <PanelHeading
            title="Last Minute Deals"
            linkTo={`/${locale}/tours?category=last-minute-deals`}
          />
          {/* Desktop: Grid layout */}
          <div className="hidden gap-3 xl:grid xl:grid-cols-2">
            {lastMinuteDeals.map((deal) => (
              <div key={deal.title} className="xl:w-auto">
                <SidebarDealCard {...deal} locale={locale} />
              </div>
            ))}
          </div>
          {/* Mobile/Tablet: Horizontal scroll */}
          <div
            className="flex gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide xl:hidden"
            style={{
              WebkitOverflowScrolling: "touch",
              scrollSnapType: "x mandatory",
            }}
          >
            {lastMinuteDeals.map((deal, index) => (
              <div
                key={`${deal.title}-${index}`}
                className="w-[280px] shrink-0 snap-start"
              >
                <div className="pointer-events-auto">
                  <SidebarDealCard {...deal} locale={locale} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New Experiences Card */}
      <div className="mt-23">
        <div className="h-auto overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm">
          <div className="overflow-hidden p-4">
            <PanelHeading
              title="New Experiences"
              linkTo={`/${locale}/tours?category=new-experiences`}
            />
            {/* Desktop: Grid layout */}
            <div
              className="hidden gap-x-3 gap-y-[calc(0.99rem*2.015)] xl:grid xl:grid-cols-2"
            >
              {sidebarNewExperiences.map((tour, index) => (
                <div key={`${tour.title}-${index}`} className="xl:w-auto">
                  <CompactTourCard {...tour} badge="new" locale={locale} />
                </div>
              ))}
            </div>
            {/* Mobile/Tablet: Horizontal scroll */}
            <div
              className="flex gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-hide xl:hidden"
              style={{
                WebkitOverflowScrolling: "touch",
                scrollSnapType: "x mandatory",
              }}
            >
              {sidebarNewExperiences.map((tour, index) => (
                <div
                  key={`${tour.title}-${index}`}
                  className="w-[280px] shrink-0 snap-start"
                >
                  <div className="pointer-events-auto">
                    <CompactTourCard {...tour} badge="new" locale={locale} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
