'use client';

import type { PersonalizedCityGuideOutput } from '@/ai/flows/personalized-city-guide';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Landmark, UtensilsCrossed, Palette } from 'lucide-react';

type CityGuideResultsProps = {
  data: PersonalizedCityGuideOutput | null;
};

const sectionConfig = {
    attractions: {
        icon: Landmark,
        title: 'Local Attractions'
    },
    dining: {
        icon: UtensilsCrossed,
        title: 'Dining Experiences'
    },
    culturalExperiences: {
        icon: Palette,
        title: 'Cultural Experiences'
    }
}

export default function CityGuideResults({ data }: CityGuideResultsProps) {
  if (!data) {
    return null;
  }

  return (
    <div className="mt-12 space-y-8">
        <div>
            <h2 className="text-3xl font-bold font-headline text-foreground mb-4">Your Personalized Guide to Jaipur</h2>
            <p className="text-lg text-muted-foreground">{data.introduction}</p>
        </div>

        <Accordion type="multiple" defaultValue={['attractions', 'dining']} className="w-full space-y-4">
            {(Object.keys(sectionConfig) as Array<keyof typeof sectionConfig>).map(key => {
                const items = data[key];
                const config = sectionConfig[key];
                if (!items || items.length === 0) return null;

                return (
                    <AccordionItem key={key} value={key} className="border-b-0">
                         <AccordionTrigger className="bg-secondary/50 hover:bg-secondary/80 px-4 py-3 rounded-md text-lg font-semibold hover:no-underline">
                            <div className="flex items-center gap-3">
                                <config.icon className="h-6 w-6 text-primary" />
                                {config.title}
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {items.map(item => (
                                    <div key={item.name} className="bg-card p-6 rounded-lg border">
                                        <h4 className="font-bold text-lg text-foreground mb-2">{item.name}</h4>
                                        <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                                        <p className="text-sm text-foreground/70 border-l-2 border-primary pl-3 italic">{item.reason}</p>
                                    </div>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                )
            })}
        </Accordion>
        
        <div className="text-center pt-6">
            <p className="text-lg text-muted-foreground">{data.conclusion}</p>
        </div>
    </div>
  );
}
