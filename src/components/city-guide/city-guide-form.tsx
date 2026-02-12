'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateCityGuide, type CityGuideState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import CityGuideResults from './city-guide-results';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const initialState: CityGuideState = {
  data: null,
  error: null,
  message: '',
};

const interests = [
  { id: 'history', label: 'History & Architecture' },
  { id: 'local-food', label: 'Local Food & Culinary' },
  { id: 'art', label: 'Art & Culture' },
  { id: 'nature', label: 'Nature & Scenery' },
  { id: 'shopping', label: 'Shopping & Markets' },
  { id: 'spiritual', label: 'Spiritual & Wellness' },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full text-base" size="lg" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
      {pending ? 'Generating Your Guide...' : 'Create My Itinerary'}
    </Button>
  );
}

export default function CityGuideForm() {
  const [state, formAction] = useFormState(generateCityGuide, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Tell Us Your Tastes</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-8">
          <div className="space-y-4">
            <Label className="text-lg font-semibold">What are your interests?</Label>
            <p className="text-sm text-muted-foreground">Select all that apply.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {interests.map((interest) => (
                <div key={interest.id} className="flex items-center space-x-2">
                  <Checkbox id={interest.id} name="interests" value={interest.id} />
                  <Label htmlFor={interest.id} className="font-normal text-sm cursor-pointer">{interest.label}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="city" className="font-semibold">City</Label>
              <Input id="city" name="city" defaultValue="Jaipur" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tripDuration" className="font-semibold">Trip Duration (Optional)</Label>
              <Input id="tripDuration" name="tripDuration" placeholder="e.g., 3 days, one week" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="foodPreferences" className="font-semibold">Food Preferences (Optional)</Label>
            <Input id="foodPreferences" name="foodPreferences" placeholder="e.g., vegetarian, spicy, fine dining" />
            <p className="text-xs text-muted-foreground">Separate with commas.</p>
          </div>
          
          <SubmitButton />
        </form>

        <CityGuideResults data={state.data} />

      </CardContent>
    </Card>
  );
}
