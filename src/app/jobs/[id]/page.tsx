import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { Job, ProviderProfile } from '@/lib/types';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Calendar, Building, Wrench } from 'lucide-react';
import { format } from 'date-fns';
import { MatchedWorkers } from './MatchedWorkers';
import { getMockJob } from '@/lib/mock-data';

async function getJob(id: string): Promise<{job: Job, provider: ProviderProfile} | null> {
  try {
    const db = getFirestore(app);
    const jobRef = doc(db, 'jobs', id);
    const jobSnap = await getDoc(jobRef);

    if (jobSnap.exists()) {
      const job = { id: jobSnap.id, ...jobSnap.data() } as Job;

      if (job.providerId) {
          const providerRef = doc(db, 'users', job.providerId);
          const providerSnap = await getDoc(providerRef);
          if(providerSnap.exists()){
            const provider = { id: providerSnap.id, ...providerSnap.data() } as ProviderProfile;
            return { job, provider };
          }
      }
      // Job exists but provider doesn't, return with placeholder
      return { job, provider: { name: "Unknown Provider"} as ProviderProfile };
    }
  } catch (error) {
    console.warn(`Could not fetch job ${id} from Firestore, using mock data.`, error);
  }

  // Fallback to mock data if Firestore fetch fails or document doesn't exist
  const mockJob = getMockJob(id);
  if (mockJob) {
      return {
          job: mockJob,
          provider: mockJob.provider || { name: "Unknown Mock Provider"} as ProviderProfile
      };
  }

  return null;
}

export default async function JobDetailsPage({ params }: { params: { id: string } }) {
  const data = await getJob(params.id);

  if (!data || !data.job) {
    notFound();
  }
  
  const { job, provider } = data;

  return (
    <div className="container py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2 capitalize">{job.status}</Badge>
                    <CardTitle className="text-3xl font-headline">{job.title}</CardTitle>
                     <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground pt-2">
                        <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span>{provider?.companyName || provider?.name || 'N/A'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{job.location}</span>
                        </div>
                         {job.postedAt && <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Posted on {format(job.postedAt.toDate(), 'PPP')}</span>
                        </div>}
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="font-semibold text-lg mb-2">Job Description</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{job.description}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><Wrench className="h-5 w-5" />Required Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {job.requiredSkills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div>
            <MatchedWorkers job={job} />
        </div>
      </div>
    </div>
  );
}
