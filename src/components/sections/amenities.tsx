
const amenities = [
  {
    icon: 'restaurant_menu',
    title: 'Fine Dining',
    description: 'Authentic local cuisine',
  },
  {
    icon: 'spa',
    title: 'Ayurvedic Spa',
    description: 'Rejuvenate your senses',
  },
  {
    icon: 'museum',
    title: 'Cultural Walks',
    description: 'Guided heritage tours',
  },
  {
    icon: 'local_taxi',
    title: 'Travel Concierge',
    description: 'Seamless city transfers',
  },
];

export function AmenitiesSection() {
  return (
    <section id="facilities" className="py-16 bg-primary/10 dark:bg-primary/5 border-y border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {amenities.map((amenity, index) => (
            <div key={index} className="p-4 flex flex-col items-center">
              <div className="w-12 h-12 mx-auto bg-primary rounded-full flex items-center justify-center mb-4 text-background-dark shadow-lg">
                <span className="material-icons">{amenity.icon}</span>
              </div>
              <h3 className="font-bold text-foreground mb-2 text-lg">{amenity.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
