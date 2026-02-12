import { AboutSection } from '@/components/sections/about';
import { AmenitiesSection } from '@/components/sections/amenities';
import { HeroSection } from '@/components/sections/hero';
import { RoomsSection } from '@/components/sections/rooms';

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* Spacer for floating booking bar */}
      <div className="h-24 md:h-32 bg-background" />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
    </>
  );
}
