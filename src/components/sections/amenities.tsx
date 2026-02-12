import { Utensils, Sparkles, Landmark, Car } from 'lucide-react';

const amenities = [
  {
    icon: Utensils,
    title: 'Fine Dining',
    description: 'Authentic local cuisine',
  },
  {
    icon: Sparkles,
    title: 'Ayurvedic Spa',
    description: 'Rejuvenate your senses',
  },
  {
    icon: Landmark,
    title: 'Cultural Walks',
    description: 'Guided heritage tours',
  },
  {
    icon: Car,
    title: 'Travel Concierge',
    description: 'Seamless city transfers',
  },
];

export function AmenitiesSection() {
  return (
    <section id="facilities" className="py-16 bg-primary/10 border-y border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {amenities.map((amenity, index) => (
            <div key={index} className="p-4 flex flex-col items-center">
              <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center mb-4 text-primary-foreground shadow-lg">
                <amenity.icon className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-foreground mb-2 text-lg">{amenity.title}</h3>
              <p className="text-sm text-muted-foreground">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
