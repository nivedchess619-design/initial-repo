'use server';
/**
 * @fileOverview An AI-powered interactive city guide that provides personalized recommendations
 * for local attractions, dining, and cultural experiences based on user preferences
 * and the homestay's traditional context.
 *
 * - getPersonalizedCityGuide - A function that generates personalized city guide recommendations.
 * - PersonalizedCityGuideInput - The input type for the getPersonalizedCityGuide function.
 * - PersonalizedCityGuideOutput - The return type for the getPersonalizedCityGuide function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedCityGuideInputSchema = z.object({
  city: z.string().describe('The name of the tier 2 city where the homestay is located.'),
  userInterests: z.array(z.string()).describe('A list of user interests, e.g., "history", "local food", "art", "nature", "shopping".'),
  homestayContext: z.string().optional().describe('Optional: Additional context about the homestay, such as its traditional or premium nature. Defaults to "premium and traditional heritage homestay".'),
  tripDuration: z.string().optional().describe('Optional: The duration of the guest\'s stay, e.g., "3 days", "one week".'),
  foodPreferences: z.array(z.string()).optional().describe('Optional: Specific food preferences or dietary restrictions, e.g., "vegetarian", "spicy Indian food", "fine dining".'),
});
export type PersonalizedCityGuideInput = z.infer<typeof PersonalizedCityGuideInputSchema>;

const RecommendationItemSchema = z.object({
  name: z.string().describe('The name of the attraction, dining spot, or cultural experience.'),
  description: z.string().describe('A brief description of the recommendation.'),
  reason: z.string().describe('The reason why this recommendation is suitable for the user, connecting it to their interests or the homestay context.'),
});

const PersonalizedCityGuideOutputSchema = z.object({
  introduction: z.string().describe('A welcoming and personalized introduction to the city guide.'),
  attractions: z.array(RecommendationItemSchema).describe('A list of recommended local attractions.'),
  dining: z.array(RecommendationItemSchema).describe('A list of recommended dining experiences.'),
  culturalExperiences: z.array(RecommendationItemSchema).describe('A list of recommended cultural experiences.'),
  conclusion: z.string().describe('A concluding remark encouraging the guest to enjoy their stay.'),
});
export type PersonalizedCityGuideOutput = z.infer<typeof PersonalizedCityGuideOutputSchema>;

export async function getPersonalizedCityGuide(input: PersonalizedCityGuideInput): Promise<PersonalizedCityGuideOutput> {
  return personalizedCityGuideFlow(input);
}

const personalizedCityGuidePrompt = ai.definePrompt({
  name: 'personalizedCityGuidePrompt',
  input: { schema: PersonalizedCityGuideInputSchema },
  output: { schema: PersonalizedCityGuideOutputSchema },
  prompt: `You are an expert local guide for guests staying at a {{homestayContext}} in {{city}}, a vibrant tier 2 city.
Your task is to create a personalized city guide based on the guest's interests, focusing on local attractions, dining, and cultural experiences that reflect the city's unique charm and the traditional essence of their accommodation.

The guest's interests are: {{#each userInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}.
{{#if tripDuration}}Their trip duration is approximately {{tripDuration}}. {{/if}}
{{#if foodPreferences}}They have specific food preferences: {{#each foodPreferences}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}. {{/if}}

Keep in mind the homestay's premium and traditional context, providing recommendations that offer an authentic and memorable experience.
Suggest diverse options that showcase the best of {{city}}.
Ensure the recommendations are suitable for a tier 2 city, highlighting unique local spots rather than generic tourist traps.

Structure your response strictly as a JSON object matching the output schema.`,
});

const personalizedCityGuideFlow = ai.defineFlow(
  {
    name: 'personalizedCityGuideFlow',
    inputSchema: PersonalizedCityGuideInputSchema,
    outputSchema: PersonalizedCityGuideOutputSchema,
  },
  async (input) => {
    const homestayContext = input.homestayContext || 'premium and traditional heritage homestay';
    const { output } = await personalizedCityGuidePrompt({ ...input, homestayContext });
    return output!;
  }
);
