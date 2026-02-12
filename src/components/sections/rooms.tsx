import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, Wifi, Bath, Bed, AirVent, BedSingle, Coffee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const rooms = [
  {
    id: 1,
    name: 'The Royal Suite',
    price: 150,
    description: 'Experience the grandeur of kings with a private balcony overlooking the main courtyard and bespoke wooden furnishings.',
    amenities: [
      { icon: BedDouble, label: 'King Bed' },
      { icon: Wifi, label: 'Wifi' },
      { icon: Bath, label: 'Bathtub' },
    ],
    image: PlaceHolderImages.find((img) => img.id === 'room-royal-suite'),
  },
  {
    id: 2,
    name: 'Courtyard View',
    price: 120,
    description: 'Wake up to the gentle sounds of the fountain in a room designed for peace, reflection, and absolute comfort.',
    amenities: [
      { icon: Bed, label: 'Queen Bed' },
      { icon: Wifi, label: 'Wifi' },
      { icon: AirVent, label: 'AC' },
    ],
    image: PlaceHolderImages.find((img) => img.id === 'room-courtyard-view'),
  },
  {
    id: 3,
    name: 'Heritage Twin',
    price: 100,
    description: 'Perfect for friends or family, offering two plush beds surrounded by authentic artifacts and warm lighting.',
    amenities: [
      { icon: BedSingle, label: 'Twin Beds' },
      { icon: Wifi, label: 'Wifi' },
      { icon: Coffee, label: 'Coffee Maker' },
    ],
    image: PlaceHolderImages.find((img) => img.id === 'room-heritage-twin'),
  },
];

export function RoomsSection() {
  return (
    <section id="rooms" className="py-20 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary uppercase tracking-widest text-sm font-semibold block mb-3">Accommodation</span>
          <h2 className="text-4xl font-bold font-headline text-foreground mb-6">Rest in Royalty</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="group overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border-border">
              <div className="relative h-64 overflow-hidden">
                {room.image && (
                  <Image
                    src={room.image.imageUrl}
                    alt={room.image.description}
                    data-ai-hint={room.image.imageHint}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                )}
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur px-3 py-1 rounded text-sm font-semibold text-primary">
                  From ${room.price}/night
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold font-headline text-foreground mb-2">{room.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{room.description}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex space-x-3 text-muted-foreground">
                    {room.amenities.map((amenity, index) => (
                      <amenity.icon key={index} className="h-5 w-5" title={amenity.label} />
                    ))}
                  </div>
                  <Link href={`/rooms/${room.id}`} className="text-primary font-semibold text-sm hover:underline">
                    View Details
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg" className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-all duration-300">
            <Link href="/rooms">View All Accommodations</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
