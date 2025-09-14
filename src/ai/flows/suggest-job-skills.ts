'use server';

/**
 * @fileOverview An AI agent that suggests relevant skills for a job posting.
 *
 * - suggestJobSkills - A function that suggests skills for a job posting.
 * - SuggestJobSkillsInput - The input type for the suggestJobSkills function.
 * - SuggestJobSkillsOutput - The return type for the suggestJobSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestJobSkillsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The description of the job for which skills are to be suggested.'),
});
export type SuggestJobSkillsInput = z.infer<typeof SuggestJobSkillsInputSchema>;

const SuggestJobSkillsOutputSchema = z.object({
  suggestedSkills: z
    .array(z.string())
    .describe('An array of suggested skills for the job.'),
});
export type SuggestJobSkillsOutput = z.infer<typeof SuggestJobSkillsOutputSchema>;

export async function suggestJobSkills(input: SuggestJobSkillsInput): Promise<SuggestJobSkillsOutput> {
  return suggestJobSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestJobSkillsPrompt',
  input: {schema: SuggestJobSkillsInputSchema},
  output: {schema: SuggestJobSkillsOutputSchema},
  prompt: `You are a job skills suggestion expert. You will suggest a list of skills required for the job based on the job description provided. 

Job Description: {{{jobDescription}}}

Please provide a list of skills that are most relevant to the job description. The skills should be specific and practical.
`,
});

const suggestJobSkillsFlow = ai.defineFlow(
  {
    name: 'suggestJobSkillsFlow',
    inputSchema: SuggestJobSkillsInputSchema,
    outputSchema: SuggestJobSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
