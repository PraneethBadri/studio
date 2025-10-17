'use server';

import { tailorPortfolioToJob, type TailorPortfolioToJobInput } from '@/ai/flows/tailor-portfolio-to-job';
import { z } from 'zod';

const ActionInputSchema = z.object({
  jobDescription: z.string().min(50, { message: 'Job description must be at least 50 characters long.' }),
  currentSkills: z.string(),
  experienceSummary: z.string(),
});

export async function tailorPortfolioAction(values: z.infer<typeof ActionInputSchema>) {
  const validatedFields = ActionInputSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      error: 'Invalid input.',
      data: null,
    };
  }
  
  const input: TailorPortfolioToJobInput = {
    jobDescription: validatedFields.data.jobDescription,
    currentSkills: validatedFields.data.currentSkills,
    experienceSummary: validatedFields.data.experienceSummary,
  };

  try {
    const result = await tailorPortfolioToJob(input);
    return { data: result, error: null };
  } catch (error) {
    console.error('AI action failed:', error);
    return {
      error: 'Failed to tailor portfolio. Please try again later.',
      data: null,
    };
  }
}
