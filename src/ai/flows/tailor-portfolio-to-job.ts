'use server';
/**
 * @fileOverview A portfolio tailoring AI agent.
 *
 * - tailorPortfolioToJob - A function that tailors portfolio content to match a job description.
 * - TailorPortfolioToJobInput - The input type for the tailorPortfolioToJob function.
 * - TailorPortfolioToJobOutput - The return type for the tailorPortfolioToJob function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TailorPortfolioToJobInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to tailor the portfolio to.'),
  currentSkills: z
    .string()
    .describe('The current skills listed in the portfolio.'),
  experienceSummary: z
    .string()
    .describe('The current experience summary in the portfolio.'),
});
export type TailorPortfolioToJobInput = z.infer<
  typeof TailorPortfolioToJobInputSchema
>;

const TailorPortfolioToJobOutputSchema = z.object({
  tailoredSkills: z.string().describe('The tailored skills for the job.'),
  tailoredExperienceSummary:
    z.string().describe('The tailored experience summary for the job.'),
});
export type TailorPortfolioToJobOutput = z.infer<
  typeof TailorPortfolioToJobOutputSchema
>;

export async function tailorPortfolioToJob(
  input: TailorPortfolioToJobInput
): Promise<TailorPortfolioToJobOutput> {
  return tailorPortfolioToJobFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tailorPortfolioToJobPrompt',
  input: {schema: TailorPortfolioToJobInputSchema},
  output: {schema: TailorPortfolioToJobOutputSchema},
  prompt: `You are an expert career counselor who specializes in tailoring resumes and portfolios to specific job descriptions.

  Based on the provided job description, you will tailor the skills and experience summary to best match the job requirements.

  Job Description: {{{jobDescription}}}
  Current Skills: {{{currentSkills}}}
  Experience Summary: {{{experienceSummary}}}

  Tailor the skills and experience summary to highlight the most relevant qualifications for the job. Ensure that the tailored content is concise, impactful, and aligned with the job requirements.

  {{#json}}
  {   "tailoredSkills": "The list of tailored skills",
      "tailoredExperienceSummary": "The tailored experience summary"
  }
  {{/json}}
  `,
});

const tailorPortfolioToJobFlow = ai.defineFlow(
  {
    name: 'tailorPortfolioToJobFlow',
    inputSchema: TailorPortfolioToJobInputSchema,
    outputSchema: TailorPortfolioToJobOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
