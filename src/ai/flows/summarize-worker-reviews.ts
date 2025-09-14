// Summarize Worker Reviews Flow
'use server';
/**
 * @fileOverview A worker review summarization AI agent.
 *
 * - summarizeWorkerReviews - A function that handles the worker review summarization process.
 * - SummarizeWorkerReviewsInput - The input type for the summarizeWorkerReviews function.
 * - SummarizeWorkerReviewsOutput - The return type for the summarizeWorkerReviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeWorkerReviewsInputSchema = z.object({
  reviews: z.array(z.string()).describe('The reviews of the worker.'),
});
export type SummarizeWorkerReviewsInput = z.infer<typeof SummarizeWorkerReviewsInputSchema>;

const SummarizeWorkerReviewsOutputSchema = z.object({
  summary: z.string().describe('The summary of the worker reviews.'),
});
export type SummarizeWorkerReviewsOutput = z.infer<typeof SummarizeWorkerReviewsOutputSchema>;

export async function summarizeWorkerReviews(input: SummarizeWorkerReviewsInput): Promise<SummarizeWorkerReviewsOutput> {
  return summarizeWorkerReviewsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeWorkerReviewsPrompt',
  input: {schema: SummarizeWorkerReviewsInputSchema},
  output: {schema: SummarizeWorkerReviewsOutputSchema},
  prompt: `You are an expert at summarizing worker reviews.

  Given the following reviews, provide a concise summary of the worker's reputation and qualifications.

  Reviews:
  {{#each reviews}}- {{{this}}}\n{{/each}}`,
});

const summarizeWorkerReviewsFlow = ai.defineFlow(
  {
    name: 'summarizeWorkerReviewsFlow',
    inputSchema: SummarizeWorkerReviewsInputSchema,
    outputSchema: SummarizeWorkerReviewsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
