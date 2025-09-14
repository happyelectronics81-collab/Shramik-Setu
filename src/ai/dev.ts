import { config } from 'dotenv';
config();

import '@/ai/flows/match-workers-to-jobs.ts';
import '@/ai/flows/suggest-job-skills.ts';
import '@/ai/flows/summarize-worker-reviews.ts';