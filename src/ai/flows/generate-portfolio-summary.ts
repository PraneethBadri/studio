// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Generates a professional portfolio summary using AI.
 *
 * - generatePortfolioSummary - A function that generates a portfolio summary.
 * - GeneratePortfolioSummaryInput - The input type for the generatePortfolioSummary function.
 * - GeneratePortfolioSummaryOutput - The return type for the generatePortfolioSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePortfolioSummaryInputSchema = z.object({
  name: z.string().describe('The name of the individual.'),
  contactDetails: z.string().describe('Contact information including phone number and email.'),
  address: z.string().describe('The current address of the individual.'),
  educationalInfo: z.string().describe('Details about the educational background.'),
  skills: z.string().describe('A list of key skills.'),
  workExperience: z.string().describe('Summary of past work experiences.'),
  achievements: z.string().describe('Notable achievements and awards.'),
  certifications: z.string().describe('List of certifications obtained.'),
});
export type GeneratePortfolioSummaryInput = z.infer<typeof GeneratePortfolioSummaryInputSchema>;

const GeneratePortfolioSummaryOutputSchema = z.object({
  summary: z.string().describe('A professional summary of the portfolio.'),
});
export type GeneratePortfolioSummaryOutput = z.infer<typeof GeneratePortfolioSummaryOutputSchema>;

export async function generatePortfolioSummary(input: GeneratePortfolioSummaryInput): Promise<GeneratePortfolioSummaryOutput> {
  return generatePortfolioSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePortfolioSummaryPrompt',
  input: {schema: GeneratePortfolioSummaryInputSchema},
  output: {schema: GeneratePortfolioSummaryOutputSchema},
  prompt: `Create a professional summary for a portfolio.

Here are the details:
Name: {{{name}}}
Contact Details: {{{contactDetails}}}
Address: {{{address}}}
Educational Info: {{{educationalInfo}}}
Skills: {{{skills}}}
Work Experience: {{{workExperience}}}
Achievements: {{{achievements}}}
Certifications: {{{certifications}}}

Summary:`,
});

const generatePortfolioSummaryFlow = ai.defineFlow(
  {
    name: 'generatePortfolioSummaryFlow',
    inputSchema: GeneratePortfolioSummaryInputSchema,
    outputSchema: GeneratePortfolioSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
