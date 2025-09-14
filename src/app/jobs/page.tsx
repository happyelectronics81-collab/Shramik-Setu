
import { Suspense } from 'react';
import { getFirestore, collection, query, orderBy, getDocs, where } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { Job, ProviderProfile } from '@/lib/types';
import { mockJobs, mockProviders } from '@/lib/mock-data';
import { JobCard } from '@/components/shared/JobCard';
import { JobCardSkeleton } from '@/components/shared/Skeletons';

async function getAllJobs(): Promise<Job[]> {
  try {
    const db = getFirestore(app);
    const jobsCol = collection(db, 'jobs');
    const q = query(jobsCol, orderBy('postedAt', 'desc'));
    const jobSnapshot = await getDocs(q);
    const jobs = jobSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));

    if (jobs.length > 0) {
      // Fetch provider info for each job
      const providerIds = [...new Set(jobs.map(job => job.providerId))];
      if(providerIds.length > 0) {
        const providersQuery = query(collection(db, 'users'), where('__name__', 'in', providerIds));
        const providersSnap = await getDocs(providersQuery);
        const providersMap = new Map(providersSnap.docs.map(doc => [doc.id, doc.data() as ProviderProfile]));
        return jobs.map(job => ({ ...job, provider: providersMap.get(job.providerId) }));
      }
      return jobs;
    }
  } catch (error) {
    console.warn("Could not fetch jobs from Firestore, using mock data.", error);
  }
  
  // Fallback to mock data
  return mockJobs;
}

async function JobsList() {
  const jobs = await getAllJobs();
  if (jobs.length === 0) {
    return <p className="text-muted-foreground text-center col-span-full py-8">No jobs posted yet.</p>;
  }
  return (
    <>
      {jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </>
  );
}

export default function JobsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
        <section className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Explore Job Openings</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                Find your next opportunity. Browse through all available jobs from our trusted providers.
            </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Suspense fallback={Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)}>
              <JobsList />
            </Suspense>
        </div>
    </div>
  );
}
