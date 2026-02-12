'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DatePicker } from '@/components/ui/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-courtyard');

  return (
    <div id="top" className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/30 to-transparent"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <span className="text-primary tracking-[0.2em] uppercase text-sm md:text-base mb-4 font-semibold animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Established 1924
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold text-white mb-6 leading-tight max-w-4xl drop-shadow-lg animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Experience Timeless <span className="italic text-primary">Heritage</span>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl max-w-2xl font-light mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          A sanctuary of culture in the heart of the city. Where history whispers from every stone and luxury meets tradition.
        </p>
      </div>

      <div id="booking" className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-20 px-4">
        <div className="max-w-5xl mx-auto">
          <Card className="p-6 shadow-2xl border-primary/20 bg-card/95 backdrop-blur-sm">
            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <Label htmlFor="arrival-date" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Arrival</Label>
                <DatePicker id="arrival-date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="departure-date" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Departure</Label>
                <DatePicker id="departure-date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="guests" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Guests</Label>
                <Select>
                  <SelectTrigger id="guests" className="w-full">
                    <SelectValue placeholder="2 Guests" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Guest</SelectItem>
                    <SelectItem value="2">2 Guests</SelectItem>
                    <SelectItem value="3">3 Guests</SelectItem>
                    <SelectItem value="4">4+ Guests</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full bg-accent text-accent-foreground font-bold py-3 text-base h-auto hover:bg-accent/90 transition-colors shadow-lg lg:mt-0 mt-4">
                Check Availability
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
