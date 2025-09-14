import Link from 'next/link';
import { Suspense } from 'react';
import { getFirestore, collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { Job, WorkerProfile } from '@/lib/types';

import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JobCard } from '@/components/shared/JobCard';
import { WorkerCard } from '@/components/shared/WorkerCard';
import { JobCardSkeleton, WorkerCardSkeleton } from '@/components/shared/Skeletons';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

async function getRecentJobs() {
  const db = getFirestore(app);
  const jobsCol = collection(db, 'jobs');
  const q = query(jobsCol, orderBy('postedAt', 'desc'), limit(6));
  const jobSnapshot = await getDocs(q);
  return jobSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
}

async function getTopWorkers() {
  const db = getFirestore(app);
  const usersCol = collection(db, 'users');
  const q = query(usersCol, limit(6)); // Replace with actual rating logic
  const userSnapshot = await getDocs(q);
  return userSnapshot.docs
    .map(doc => ({ id: doc.id, ...doc.data() } as WorkerProfile))
    .filter(user => user.role === 'worker');
}

async function JobsList() {
  const jobs = await getRecentJobs();
  if (jobs.length === 0) {
    return <p className="text-muted-foreground text-center col-span-full">No jobs posted yet.</p>;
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
    return <p className="text-muted-foreground text-center col-span-full">No workers available yet.</p>;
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
    <div className="container mx-auto px-4 py-8 md:py-12">
      <section className="text-center py-16 md:py-24">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
          Welcome to <span className="text-primary">Shramik Setu</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          The bridge connecting skilled laborers with those who need their expertise. Find the right talent or the perfect job, effortlessly.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
           <div className="relative w-full max-w-lg mx-auto">
             <Input placeholder="Search for skills or jobs..." className="pl-10 h-12 text-base" />
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
           </div>
           <Button size="lg" className="h-12 text-base">Search</Button>
        </div>
      </section>

      <Tabs defaultValue="jobs" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto h-12">
          <TabsTrigger value="jobs" className="text-base">Find Jobs</TabsTrigger>
          <TabsTrigger value="workers" className="text-base">Find Workers</TabsTrigger>
        </TabsList>
        <TabsContent value="jobs" className="mt-8">
          <h2 className="text-3xl font-bold text-center mb-8 font-headline">Recent Job Openings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Suspense fallback={Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)}>
              <JobsList />
            </Suspense>
          </div>
           <div className="text-center mt-8">
            <Button variant="outline" asChild>
                <Link href="/jobs">View All Jobs</Link>
            </Button>
        </div>
        </TabsContent>
        <TabsContent value="workers" className="mt-8">
          <h2 className="text-3xl font-bold text-center mb-8 font-headline">Available Workers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Suspense fallback={Array.from({ length: 6 }).map((_, i) => <WorkerCardSkeleton key={i} />)}>
              <WorkersList />
            </Suspense>
          </div>
            <div className="text-center mt-8">
                <Button variant="outline" asChild>
                    <Link href="/workers">View All Workers</Link>
                </Button>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
