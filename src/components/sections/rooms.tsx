import Image from 'next/image';
import Link from 'next/link';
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
      { icon: 'king_bed', label: 'King Bed' },
      { icon: 'wifi', label: 'Wifi' },
      { icon: 'bathtub', label: 'Bathtub' },
    ],
    image: PlaceHolderImages.find((img) => img.id === 'room-royal-suite'),
  },
  {
    id: 2,
    name: 'Courtyard View',
    price: 120,
    description: 'Wake up to the gentle sounds of the fountain in a room designed for peace, reflection, and absolute comfort.',
    amenities: [
      { icon: 'bed', label: 'Queen Bed' },
      { icon: 'wifi', label: 'Wifi' },
      { icon: 'ac_unit', label: 'AC' },
    ],
    image: PlaceHolderImages.find((img) => img.id === 'room-courtyard-view'),
  },
  {
    id: 3,
    name: 'Heritage Twin',
    price: 100,
    description: 'Perfect for friends or family, offering two plush beds surrounded by authentic artifacts and warm lighting.',
    amenities: [
      { icon: 'single_bed', label: 'Twin Beds' },
      { icon: 'wifi', label: 'Wifi' },
      { icon: 'coffee_maker', label: 'Coffee Maker' },
    ],
    image: PlaceHolderImages.find((img) => img.id === 'room-heritage-twin'),
  },
];

export function RoomsSection() {
  return (
    <section id="rooms" className="py-20 bg-white dark:bg-[#1a180c] relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary uppercase tracking-widest text-sm font-semibold block mb-3">Accommodation</span>
          <h2 className="text-4xl font-bold text-background-dark dark:text-white mb-6">Rest in Royalty</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="group bg-background-light dark:bg-background-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border border-gray-100 dark:border-gray-800">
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
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded text-sm font-semibold text-gray-800 dark:text-primary">
                  From ${room.price}/night
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{room.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{room.description}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex space-x-3 text-gray-500 dark:text-gray-400">
                    {room.amenities.map((amenity, index) => (
                      <span key={index} className="material-icons text-sm" title={amenity.label}>{amenity.icon}</span>
                    ))}
                  </div>
                  <Link href={`/rooms/${room.id}`} className="text-primary font-semibold text-sm hover:underline">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
            <Link href="/rooms" className="inline-block border-2 border-background-dark dark:border-primary text-background-dark dark:text-primary px-8 py-3 rounded font-bold hover:bg-background-dark hover:text-white dark:hover:bg-primary dark:hover:text-background-dark transition-all duration-300">
                View All Accommodations
            </Link>
        </div>
      </div>
    </section>
  );
}
