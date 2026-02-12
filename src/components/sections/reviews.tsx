import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const reviews = [
  {
    name: 'Ananya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    quote: "An unforgettable stay! It felt like stepping back in time but with all modern comforts. The hospitality was exceptional.",
  },
  {
    name: 'James & Emily',
    location: 'London, UK',
    rating: 5,
    quote: "The perfect blend of history and luxury. Every corner of the haveli has a story. We loved the personalized city tour arranged by the staff.",
  },
  {
    name: 'Rohan Gupta',
    location: 'Bengaluru, India',
    rating: 4,
    quote: "A true gem. The food was divine, and the ambiance was incredibly peaceful. A much-needed escape from the city hustle.",
  },
];

export function ReviewsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary uppercase tracking-widest text-sm font-semibold block mb-3">Testimonials</span>
          <h2 className="text-4xl font-bold font-headline text-foreground mb-6">What Our Guests Say</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-card border-border shadow-md flex flex-col">
              <CardContent className="p-8 flex flex-col flex-grow">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < review.rating ? 'text-primary fill-current' : 'text-muted'}`}
                    />
                  ))}
                </div>
                <blockquote className="text-muted-foreground italic mb-6 flex-grow">
                  "{review.quote}"
                </blockquote>
                <div>
                  <p className="font-bold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
