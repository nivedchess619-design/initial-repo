import { AboutSection } from '@/components/sections/about';
import { AmenitiesSection } from '@/components/sections/amenities';
import { HeroSection } from '@/components/sections/hero';
import { ReviewsSection } from '@/components/sections/reviews';
import { RoomsSection } from '@/components/sections/rooms';

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* Spacer for floating booking bar */}
      <div className="h-32 md:h-40 bg-background" />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
      <ReviewsSection />
    </>
  );
}
