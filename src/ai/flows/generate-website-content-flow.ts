'use server';
/**
 * @fileOverview An AI agent for generating website content based on user prompts.
 *
 * - generateWebsiteContent - A function that handles the website content generation process.
 * - GenerateWebsiteContentInput - The input type for the generateWebsiteContent function.
 * - GenerateWebsiteContentOutput - The return type for the generateWebsiteContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateWebsiteContentInputSchema = z.object({
  websitePurpose: z.string().describe('The overall purpose and theme of the website.'),
  sectionType: z
    .string()
    .describe('The type of website section for which content is being generated (e.g., "headline", "paragraph", "product description", "call to action").'),
  prompt: z.string().describe('The specific prompt or instructions from the user for generating content for this section.'),
});
export type GenerateWebsiteContentInput = z.infer<typeof GenerateWebsiteContentInputSchema>;

const GenerateWebsiteContentOutputSchema = z.object({
  generatedContent: z.string().describe('The AI-generated text content for the specified website section.'),
});
export type GenerateWebsiteContentOutput = z.infer<typeof GenerateWebsiteContentOutputSchema>;

export async function generateWebsiteContent(input: GenerateWebsiteContentInput): Promise<GenerateWebsiteContentOutput> {
  return generateWebsiteContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWebsiteContentPrompt',
  input: { schema: GenerateWebsiteContentInputSchema },
  output: { schema: GenerateWebsiteContentOutputSchema },
  prompt: `You are an AI assistant specialized in generating concise, relevant, and engaging text content for various sections of a website.

Your task is to create content for a specific website section based on the provided details. The content should be professional, creative, and directly address the user's prompt while aligning with the overall website purpose.

Website Purpose: {{{websitePurpose}}}
Section Type: {{{sectionType}}}
User Prompt: {{{prompt}}}

Generate the content for this section. Focus on delivering high-quality text that fits the section type and user's intent. Output only the generated content.`,
});

const generateWebsiteContentFlow = ai.defineFlow(
  {
    name: 'generateWebsiteContentFlow',
    inputSchema: GenerateWebsiteContentInputSchema,
    outputSchema: GenerateWebsiteContentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
