'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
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
    <div id="top" className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {heroImage && (
        <div className="absolute inset-0 w-full h-full bg-cover bg-center">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-90"></div>
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <span className="text-primary tracking-[0.2em] uppercase text-sm md:text-base mb-4 font-semibold animate-fade-in-up">Established 1924</span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl drop-shadow-lg">
            Experience Timeless <span className="italic text-primary">Heritage</span>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl max-w-2xl font-light mb-12 leading-relaxed">
            A sanctuary of culture in the heart of the city. Where history whispers from every stone and luxury meets tradition.
        </p>
      </div>

      <div id="booking" className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-20 px-4">
        <div className="max-w-5xl mx-auto bg-white dark:bg-background-dark rounded-lg shadow-2xl p-6 border border-primary/20">
          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="relative space-y-1">
              <Label htmlFor="arrival-date" className="block text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">Arrival</Label>
              <input id="arrival-date" className="w-full bg-background-light dark:bg-background-dark/50 border border-gray-200 dark:border-gray-700 rounded px-3 py-2.5 text-gray-700 dark:text-gray-200 focus:ring-primary focus:border-primary" type="date"/>
            </div>
            <div className="relative space-y-1">
              <Label htmlFor="departure-date" className="block text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">Departure</Label>
              <input id="departure-date" className="w-full bg-background-light dark:bg-background-dark/50 border border-gray-200 dark:border-gray-700 rounded px-3 py-2.5 text-gray-700 dark:text-gray-200 focus:ring-primary focus:border-primary" type="date"/>
            </div>
            <div className="relative space-y-1">
                <Label htmlFor="guests" className="block text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">Guests</Label>
                <Select>
                  <SelectTrigger id="guests" className="w-full bg-background-light dark:bg-background-dark/50 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 focus:ring-primary focus:border-primary h-auto py-2.5">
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
            <Button type="submit" className="w-full bg-primary text-background-dark font-bold py-3 rounded hover:bg-primary/90 transition-colors shadow-lg h-auto lg:mt-0 mt-4">
              Check Availability
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
