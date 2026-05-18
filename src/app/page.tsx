import {
  pickupTours,
  recommendedTours,
  topRatedTours,
  leisureTours,
  destinations,
} from "@/lib/data/homepage";
import { HeroSection } from "@/components/sections/HeroSection";
import { TourCarouselSection } from "@/components/homepage/TourCarouselSection";
import { DestinationsSection } from "@/components/homepage/DestinationsSection";
import { SidebarPanel } from "@/components/homepage/SidebarPanel";
import { NewsletterSection } from "@/components/homepage/NewsletterSection";
import { FeaturesSection } from "@/components/homepage/FeaturesSection";
import { ExploreMoreSection } from "@/components/homepage/ExploreMoreSection";
import { Footer } from "@/components/homepage/Footer";

export default async function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[color:var(--page-bg)]">
      {/* Hero Section */}
      <HeroSection locale="en" pickupTours={pickupTours} />

      {/* Main Content */}
      <main className="mx-auto max-w-[1520px] overflow-x-hidden px-4 pb-[3.4rem] pt-[1.4875rem] sm:px-6 sm:pb-14 md:pt-6 xl:pt-5">
        <div className="grid gap-5 md:gap-8 xl:grid-cols-[minmax(0,1fr)_430px] xl:gap-7">
          {/* Left Column - Tour Sections */}
          <div className="min-w-0 space-y-[1.7rem] md:space-y-6 xl:space-y-5">
            {/* Featured Tours */}
            <TourCarouselSection
              id="tours"
              title="Featured Tours"
              items={pickupTours}
              locale="en"
            />

            <div className="space-y-[1.7rem] pt-0 md:space-y-6 md:pt-4 xl:space-y-4 xl:pt-5">
              {/* Destinations Section */}
              <DestinationsSection destinations={destinations} locale="en" />

              {/* Recommended Tours */}
              <TourCarouselSection
                id="recommended"
                title="Recommended for You"
                items={recommendedTours}
                locale="en"
              />

              {/* Top Rated Tours */}
              <TourCarouselSection
                id="deals"
                title="Top Rated Experiences"
                items={topRatedTours}
                locale="en"
              />

              {/* Leisure Tours */}
              <TourCarouselSection
                id="leisure"
                title="Likely to Sell Out"
                items={leisureTours}
                locale="en"
              />
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="min-w-0 pt-5 md:pt-6 xl:pt-4">
            <SidebarPanel locale="en" />
          </div>
        </div>
      </main>

      {/* Newsletter Section */}
      <div className="mx-auto max-w-[1520px] px-4 sm:px-6">
        <NewsletterSection />
      </div>

      {/* Features Section */}
      <div className="mx-auto mb-[3.4rem] max-w-[1520px] px-4 sm:px-6 md:mb-14">
        <FeaturesSection />
      </div>

      {/* Explore More Section */}
      <div className="mb-[3.4rem] md:mb-14">
        <ExploreMoreSection />
      </div>

      {/* Footer */}
      <Footer locale="en" />
    </div>
  );
}