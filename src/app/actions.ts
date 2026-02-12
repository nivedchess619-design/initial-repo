'use server';

import {
  getPersonalizedCityGuide,
  type PersonalizedCityGuideInput,
  type PersonalizedCityGuideOutput,
} from '@/ai/flows/personalized-city-guide';
import { z } from 'zod';

const CityGuideFormSchema = z.object({
  city: z.string().min(1, 'City is required.'),
  interests: z.array(z.string()).min(1, 'Please select at least one interest.'),
  tripDuration: z.string().optional(),
  foodPreferences: z.string().optional(),
});

export type CityGuideState = {
  data: PersonalizedCityGuideOutput | null;
  error: string | null;
  message: string;
};

export async function generateCityGuide(
  prevState: CityGuideState,
  formData: FormData,
): Promise<CityGuideState> {
  try {
    const validatedFields = CityGuideFormSchema.safeParse({
      city: formData.get('city'),
      interests: formData.getAll('interests'),
      tripDuration: formData.get('tripDuration'),
      foodPreferences: formData.get('foodPreferences'),
    });

    if (!validatedFields.success) {
      return {
        data: null,
        error: 'Invalid input.',
        message: validatedFields.error.flatten().fieldErrors.interests?.[0] || 'Invalid form data.',
      };
    }

    const { city, interests, tripDuration, foodPreferences } = validatedFields.data;

    const input: PersonalizedCityGuideInput = {
      city,
      userInterests: interests,
      homestayContext: 'premium and traditional heritage homestay',
      tripDuration: tripDuration || undefined,
      foodPreferences: foodPreferences ? foodPreferences.split(',').map(s => s.trim()) : undefined,
    };

    const guide = await getPersonalizedCityGuide(input);

    return {
      data: guide,
      error: null,
      message: 'Successfully generated your personalized city guide!',
    };
  } catch (e: any) {
    console.error('Error generating city guide:', e);
    return {
      data: null,
      error: 'An unexpected error occurred.',
      message: 'Failed to generate city guide. Please try again later.',
    };
  }
}
