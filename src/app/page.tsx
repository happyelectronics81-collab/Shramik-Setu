import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';
import { getFirestore, collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { Job, WorkerProfile } from '@/lib/types';
import { mockJobs, mockWorkers } from '@/lib/mock-data';

import { Button } from '@/components/ui/button';
import { JobCard } from '@/components/shared/JobCard';
import { WorkerCard } from '@/components/shared/WorkerCard';
import { JobCardSkeleton, WorkerCardSkeleton } from '@/components/shared/Skeletons';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight, Users, Briefcase } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

async function getRecentJobs() {
  try {
    const db = getFirestore(app);
    const jobsCol = collection(db, 'jobs');
    const q = query(jobsCol, orderBy('postedAt', 'desc'), limit(4));
    const jobSnapshot = await getDocs(q);
    const jobs = jobSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
    if (jobs.length > 0) return jobs;
  } catch (error) {
    console.warn("Could not fetch jobs from Firestore, using mock data.", error);
  }
  return mockJobs.slice(0, 4);
}

async function getTopWorkers() {
    try {
        const db = getFirestore(app);
        const usersCol = collection(db, 'users');
        const q = query(usersCol, where('role', '==', 'worker'), limit(4));
        const userSnapshot = await getDocs(q);
        const workers = userSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WorkerProfile));
        if (workers.length > 0) return workers;
    } catch (error) {
        console.warn("Could not fetch workers from Firestore, using mock data.", error);
    }
    return mockWorkers.slice(0, 4);
}

async function JobsList() {
  const jobs = await getRecentJobs();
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

async function WorkersList() {
  const workers = await getTopWorkers();
  if (workers.length === 0) {
    return <p className="text-muted-foreground text-center col-span-full py-8">No workers available yet.</p>;
  }
  return (
    <>
      {workers.map(worker => (
        <WorkerCard key={worker.id} worker={worker} />
      ))}
    </>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative bg-background pt-16 md:pt-24 pb-20">
        <div className="container px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="md:col-span-1">
                    <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight mb-4">
                        Find skilled workers, <span className="text-primary">fast</span>.
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl">
                       The bridge connecting skilled laborers with those who need their expertise. Find the right talent or the perfect job, effortlessly.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Button size="lg" asChild className="h-12 text-base">
                            <Link href="/jobs">Explore Jobs <ArrowRight className="ml-2" /></Link>
                        </Button>
                        <Button size="lg" asChild variant="secondary" className="h-12 text-base">
                            <Link href="/workers">Find Workers</Link>
                        </Button>
                    </div>
                </div>
                 <div className="relative h-64 md:h-auto md:aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                     <Image
                        src="https://picsum.photos/seed/hero/800/600"
                        alt="Skilled workers collaborating"
                        fill
                        className="object-cover"
                        data-ai-hint="construction workers team"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
            </div>
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Featured Workers</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Top-rated professionals ready to take on your next project.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             <Suspense fallback={Array.from({ length: 4 }).map((_, i) => <WorkerCardSkeleton key={i} />)}>
              <WorkersList />
            </Suspense>
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/workers">View All Workers</Link>
            </Button>
        </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Recent Job Openings</h2>
             <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">New opportunities are posted daily. Find your next gig here.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Suspense fallback={Array.from({ length: 4 }).map((_, i) => <JobCardSkeleton key={i} />)}>
              <JobsList />
            </Suspense>
          </div>
           <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/jobs">View All Jobs</Link>
            </Button>
        </div>
        </div>
      </section>
    </>
  );
}
