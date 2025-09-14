'use server';

/**
 * @fileOverview Matches workers to jobs based on skills, experience, and reviews.
 *
 * - matchWorkersToJobs - A function that matches workers to jobs.
 * - MatchWorkersToJobsInput - The input type for the matchWorkersToJobs function.
 * - MatchWorkersToJobsOutput - The return type for the matchWorkersToJobs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchWorkersToJobsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The description of the job, including required skills.'),
  workerProfiles: z.array(z.string()).describe('Array of worker profile summaries.'),
});

export type MatchWorkersToJobsInput = z.infer<typeof MatchWorkersToJobsInputSchema>;

const MatchWorkersToJobsOutputSchema = z.array(
  z.object({
    workerId: z.string().describe('The ID of the worker.'),
    matchScore:
      z
        .number()
        .describe('A score indicating how well the worker matches the job.'),
    reason:
      z.string().describe('Explanation of why the worker is a good match for the job.'),
  })
);

export type MatchWorkersToJobsOutput = z.infer<typeof MatchWorkersToJobsOutputSchema>;

export async function matchWorkersToJobs(
  input: MatchWorkersToJobsInput
): Promise<MatchWorkersToJobsOutput> {
  return matchWorkersToJobsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchWorkersToJobsPrompt',
  input: {schema: MatchWorkersToJobsInputSchema},
  output: {schema: MatchWorkersToJobsOutputSchema},
  prompt: `You are an expert job matching agent. Given a job description and
  a list of worker profiles, determine the suitability of each worker for the job.

  Job Description: {{{jobDescription}}}

  Worker Profiles:
  {{#each workerProfiles}}
  - {{{this}}}
  {{/each}}

  For each worker, provide a match score (0-100) and a brief explanation of why
  they are or are not a good fit. Return a JSON array of worker matches.  The workerId isn't explicitly provided in the worker profiles so create a unique id for each entry.
  `,
});

const matchWorkersToJobsFlow = ai.defineFlow(
  {
    name: 'matchWorkersToJobsFlow',
    inputSchema: MatchWorkersToJobsInputSchema,
    outputSchema: MatchWorkersToJobsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
