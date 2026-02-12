import CityGuideForm from '@/components/city-guide/city-guide-form';

export default function CityGuidePage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center mb-12">
          <span className="text-primary uppercase tracking-widest text-sm font-semibold block mb-3">
            Your Personal Concierge
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold font-headline text-foreground mb-4">
            Interactive City Guide
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            Let our AI-powered guide curate a personalized itinerary for your stay. Discover hidden gems, authentic cuisine, and cultural experiences tailored just for you.
          </p>
        </div>
        <CityGuideForm />
      </div>
    </div>
  );
}
