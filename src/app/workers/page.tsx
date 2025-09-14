import { Suspense } from 'react';
import { getFirestore, collection, query, getDocs, where } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { WorkerProfile } from '@/lib/types';
import { mockWorkers } from '@/lib/mock-data';

import { WorkerCard } from '@/components/shared/WorkerCard';
import { WorkerCardSkeleton } from '@/components/shared/Skeletons';

async function getAllWorkers() {
  try {
    const db = getFirestore(app);
    const usersCol = collection(db, 'users');
    const q = query(usersCol, where("role", "==", "worker"));
    const userSnapshot = await getDocs(q);
    const workers = userSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WorkerProfile));
    if (workers.length > 0) return workers;
  } catch (error) {
    console.warn("Could not fetch workers from Firestore, using mock data.", error);
  }

  return mockWorkers;
}

async function WorkersList() {
  const workers = await getAllWorkers();
  if (workers.length === 0) {
    return <p className="text-muted-foreground text-center col-span-full">No workers have signed up yet.</p>;
  }
  return (
    <>
      {workers.map(worker => (
        <WorkerCard key={worker.id} worker={worker} />
      ))}
    </>
  );
}

export default function WorkersPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
        <section className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Find Skilled Workers</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                Browse our directory of talented and verified workers to find the perfect match for your job.
            </p>
        </section>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <Suspense fallback={Array.from({ length: 8 }).map((_, i) => <WorkerCardSkeleton key={i} />)}>
              <WorkersList />
            </Suspense>
        </div>
    </div>
  );
}
