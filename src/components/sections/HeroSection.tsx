'use client';

import { MapPin, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { heroStats } from "@/lib/data/homepage";

interface HeroTour {
  title: string;
  duration: string;
  price: string;
  rating: string;
  reviews: number;
  image: string;
}

interface HeroSectionProps {
  locale?: string;
  pickupTours: HeroTour[];
}

export function HeroSection({ locale = "en", pickupTours }: HeroSectionProps) {
  const [isSearchBarSticky, setIsSearchBarSticky] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const searchBarRef = useRef<HTMLDivElement>(null);
  const searchBarInitialTop = useRef<number | null>(null);
  const desktopScrollRef = useRef<HTMLDivElement>(null);

  const carouselItems = pickupTours.slice(0, 6);

  const scroll = (direction: "left" | "right") => {
    const container = desktopScrollRef.current;
    if (!container) return;

    const scrollAmount = 320;
    const currentScroll = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    if (direction === "left") {
      const newScrollPosition = Math.max(0, currentScroll - scrollAmount);
      container.scrollTo({
        left: newScrollPosition,
        behavior: "smooth",
      });
    } else {
      const newScrollPosition = Math.min(maxScroll, currentScroll + scrollAmount);
      container.scrollTo({
        left: newScrollPosition,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!searchBarRef.current) return;

      if (searchBarInitialTop.current === null) {
        const rect = searchBarRef.current.getBoundingClientRect();
        searchBarInitialTop.current = rect.top + window.scrollY;
      }

      const scrollPosition = window.scrollY;
      const threshold = searchBarInitialTop.current - 150;
      const shouldBeSticky = scrollPosition >= threshold;

      setIsSearchBarSticky((prev) => {
        if (prev !== shouldBeSticky) {
          return shouldBeSticky;
        }
        return prev;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[50vh] items-start overflow-visible bg-[color:var(--brand-green)] pb-4 pt-[12vh] sm:min-h-[52vh] md:min-h-[50vh] lg:min-h-[52vh] xl:min-h-[60vh]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/images/hero_pic.jpg"
          alt="African safari landscape at sunset"
          fill
          className="object-cover object-[center_bottom] opacity-80 lg:object-[center_80%] xl:object-center"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.5),rgba(0,0,0,0.18)_25%,rgba(122,69,11,0.14)_60%,rgba(0,0,0,0.2)),radial-gradient(circle_at_center,rgba(255,174,58,0.28),transparent_42%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1520px] overflow-visible px-2 py-10 sm:px-4 sm:py-14 md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1
            className="mx-auto mt-4 w-full max-w-none overflow-hidden text-ellipsis whitespace-nowrap px-2 text-center text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.55)]"
            style={{
              fontFamily: "var(--font-hero)",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 4.5vw, 2.75rem)",
              lineHeight: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "0px",
            }}
          >
            Discover the Soul of Africa
          </h1>

          <p
            className="mt-1 whitespace-nowrap px-2 text-white/92 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
            style={{
              fontFamily: "GT Eesti Pro Display, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(11px, 3.5vw, 24px)",
              lineHeight: "clamp(16px, 4.5vw, 30px)",
              letterSpacing: "0px",
            }}
          >
            Unforgettable safari tours and cultural experiences await
          </p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-green)]" />
            <p className="text-xs font-medium tracking-wide text-white/80">
              Real-time availability
            </p>
          </div>

          {/* Hero Search Bar */}
          <div className="relative mx-auto mt-4 w-full max-w-4xl sm:mt-3.5 md:mt-4 lg:max-w-2xl">
            <div
              ref={searchBarRef}
              className={`${
                isSearchBarSticky
                  ? "fixed left-0 right-0 top-0 z-50 px-3 py-2 lg:static lg:px-0 lg:py-0 lg:opacity-100"
                  : "static opacity-100"
              }`}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    window.location.href = `/${locale}/tours?search=${encodeURIComponent(searchQuery.trim())}`;
                  }
                }}
                className="relative"
              >
                <div
                  id="hero-search-bar"
                  className="mx-auto grid w-full grid-cols-[1fr_auto] gap-0 rounded-lg border border-slate-200 bg-white shadow-md"
                >
                  <div className="flex items-center gap-2 px-2 py-1.5 text-left text-slate-900">
                    <MapPin className="size-3 shrink-0 text-[color:var(--brand-green)]" />
                    <div className="min-w-0 flex-1">
                      <p className="mb-0 text-[9px] font-semibold sm:text-[10px]">
                        Where to?
                      </p>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-auto w-full border-0 bg-transparent px-1 py-0 text-[11px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
                        style={{
                          caretColor: "#01311a",
                          textAlign: "left",
                        }}
                        placeholder="Search destinations, tours..."
                        autoComplete="off"
                      />
                    </div>
                  </div>

                  <div className="p-1">
                    <button
                      type="submit"
                      className="flex h-full w-full items-center justify-center gap-1 rounded-lg bg-[color:var(--brand-green)] px-3 text-[10px] font-medium text-white transition hover:bg-[color:var(--brand-green-2)] sm:min-h-8 sm:px-4 sm:text-[11px]"
                    >
                      <Search className="size-2.5 sm:size-3" />
                      Search
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Stats - Desktop only */}
          <div className="mt-3 hidden grid-cols-3 gap-2 sm:mt-3.5 md:mt-4 md:grid">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-black/20 px-2.5 py-2 backdrop-blur-sm"
              >
                <p className="text-base font-black">{stat.value}</p>
                <p className="mt-0.5 text-[10px] text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pickup Tours Carousel */}
        {carouselItems.length > 0 && (
          <div className="mt-4 overflow-visible sm:mt-5 md:mt-6">
            <h2
              className="mb-3 text-center font-semibold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
              style={{ fontSize: "clamp(15px, 2.5vw, 16px)" }}
            >
              Pick up where you left off
            </h2>

            <div className="overflow-visible">
              {/* Desktop Carousel */}
              <div className="mx-auto hidden w-full max-w-full items-center gap-2 px-1 sm:gap-3 md:flex lg:gap-4">
                {carouselItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => scroll("left")}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-white/95 text-slate-900 shadow-lg backdrop-blur-sm transition hover:scale-110 hover:bg-white"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                )}

                <div
                  ref={desktopScrollRef}
                  className="flex min-w-0 flex-1 gap-3 overflow-x-auto overflow-y-hidden pb-6 scrollbar-hide"
                  style={{
                    WebkitOverflowScrolling: "touch",
                    scrollSnapType: "x mandatory",
                  }}
                >
                  {carouselItems.map((item, index) => (
                    <div
                      key={`${item.title}-${index}-desktop`}
                      className="w-[280px] min-w-[280px] shrink-0"
                      style={{ scrollSnapAlign: "start" }}
                    >
                      <div className="group relative block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition hover:-translate-y-0.5">
                        <div className="relative h-32 overflow-hidden bg-slate-100">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                            sizes="280px"
                          />
                          <span className="absolute left-2 top-2 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] font-bold text-white">
                            {item.duration}
                          </span>
                        </div>
                        <div className="p-3">
                          <h3 className="line-clamp-1 text-sm font-bold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs font-bold text-[color:var(--brand-green)]">
                            From {item.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {carouselItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => scroll("right")}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-white/95 text-slate-900 shadow-lg backdrop-blur-sm transition hover:scale-110 hover:bg-white"
                    aria-label="Next"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                )}
              </div>

              {/* Mobile Carousel */}
              <div
                className="snap-x snap-mandatory overflow-x-auto pb-4 scrollbar-hide md:hidden"
                style={{
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div className="flex gap-3 px-4">
                  {carouselItems.map((item, index) => (
                    <div
                      key={`${item.title}-${index}`}
                      className="w-[280px] shrink-0 snap-start"
                    >
                      <div className="group relative block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
                        <div className="relative h-32 overflow-hidden bg-slate-100">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="280px"
                          />
                          <span className="absolute left-2 top-2 rounded-md bg-slate-900/75 px-2 py-1 text-[11px] font-bold text-white">
                            {item.duration}
                          </span>
                        </div>
                        <div className="p-3">
                          <h3 className="line-clamp-1 text-sm font-bold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs font-bold text-[color:var(--brand-green)]">
                            From {item.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
