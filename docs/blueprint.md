# **App Name**: Shramik Setu

## Core Features:

- Dual-Role Authentication: Allows workers and providers to register and login with role-specific forms. Stores user data in Firestore.
- AI Job Matching: Uses the `matchWorkersToJobs` tool flow to suggest suitable workers for a job.
- AI Skill Suggestions: Uses the `suggestJobSkills` tool flow to offer smart suggestions for what skills providers might seek, when posting a job.
- Worker Profile Summarization: Utilizes the `summarizeWorkerReviews` flow to generate concise summaries of worker reviews and ratings.
- Worker and Job Profiles: Dynamic profile pages displaying worker skills, experience, and job details fetched from Firestore.
- Job Posting: Providers can post jobs with detailed descriptions, location, and required skills.
- Responsive UI: Mobile-responsive design built with ShadCN/UI components, ensuring accessibility and usability across devices.

## Style Guidelines:

- Primary color: Vibrant orange (#F2913D) to convey energy and reliability, aligning with the idea of connection.
- Background color: Light beige (#F5F5DC), offering a neutral backdrop that emphasizes content.
- Accent color: Golden yellow (#FFD700) used sparingly for important highlights and CTAs.
- Body and headline font: 'PT Sans', a humanist sans-serif offering a modern yet warm aesthetic.
- Note: currently only Google Fonts are supported.
- Lucide-react icons for clear and consistent visual cues.
- Clean and intuitive layout with ShadCN/UI components to provide a consistent user experience.