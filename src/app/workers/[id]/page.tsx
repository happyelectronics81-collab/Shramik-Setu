import { doc, getDoc, getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { WorkerProfile, Review } from '@/lib/types';
import { notFound } from 'next/navigation';
import { getMockWorker } from '@/lib/mock-data';
import Image from 'next/image';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Wrench, MessageSquare, Star, User, Briefcase, Camera } from 'lucide-react';
import { ReviewSummary } from './ReviewSummary';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

async function getWorker(id: string): Promise<{worker: WorkerProfile, reviews: Review[]} | null> {
  try {
    const db = getFirestore(app);
    const workerRef = doc(db, 'users', id);
    const workerSnap = await getDoc(workerRef);

    if (workerSnap.exists() && workerSnap.data()?.role === 'worker') {
      const worker = { id: workerSnap.id, ...workerSnap.data() } as WorkerProfile;
      const reviewsQuery = query(collection(db, 'reviews'), where('workerId', '==', id));
      const reviewsSnap = await getDocs(reviewsQuery);
      const reviews = reviewsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
      return { worker, reviews };
    }
  } catch (error) {
     console.warn(`Could not fetch worker ${id} from Firestore, using mock data.`, error);
  }

  const mockWorker = getMockWorker(id);
  if (mockWorker) {
    return {
      worker: mockWorker,
      reviews: mockWorker.reviews || []
    }
  }

  return null;
}

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}


export default async function WorkerDetailsPage({ params }: { params: { id:string } }) {
    const data = await getWorker(params.id);

    if (!data) {
        notFound();
    }

    const { worker, reviews } = data;
    
    const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

    return (
        <div className="container py-12">
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <Card className="sticky top-20">
                         <CardHeader className="items-center text-center">
                            <Avatar className="h-32 w-32 mb-4 border-4 border-background">
                                <AvatarImage src={worker.avatarUrl || `https://picsum.photos/seed/${worker.id}/200`} />
                                <AvatarFallback className="text-5xl">{getInitials(worker.name)}</AvatarFallback>
                            </Avatar>
                            <CardTitle className="text-2xl font-headline">{worker.name}</CardTitle>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="h-4 w-4"/> {worker.location}
                            </div>
                             <div className="flex items-center gap-1 text-amber-500 pt-2">
                                <Star className="w-5 h-5 fill-current" />
                                <span className="text-lg font-bold text-foreground">{averageRating}</span>
                                <span className="text-sm text-muted-foreground">({reviews.length} reviews)</span>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm space-y-3">
                             <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-muted-foreground"/> <span>{worker.email}</span>
                             </div>
                              <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-muted-foreground"/> <span>{worker.phone}</span>
                             </div>
                             <Button className="w-full mt-4">Contact {worker.name.split(' ')[0]}</Button>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><User className="h-5 w-5 text-primary" /> About</CardTitle></CardHeader>
                        <CardContent>
                             <p className="text-muted-foreground">{worker.bio || "No biography provided."}</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><Wrench className="h-5 w-5 text-primary" /> Skills</CardTitle></CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                             {worker.skills.map(skill => <Badge key={skill} variant="secondary" className="text-base py-1 px-3">{skill}</Badge>)}
                        </CardContent>
                    </Card>

                    {worker.workImages && worker.workImages.length > 0 && (
                        <Card>
                            <CardHeader><CardTitle className="flex items-center gap-2"><Camera className="h-5 w-5 text-primary" /> Work Showcase</CardTitle></CardHeader>
                            <CardContent>
                                <Carousel className="w-full">
                                    <CarouselContent>
                                        {worker.workImages.map((image, index) => (
                                        <CarouselItem key={index}>
                                            <div className="p-1">
                                            <Card>
                                                <CardContent className="relative aspect-video flex items-center justify-center p-0 overflow-hidden rounded-lg">
                                                     <Image src={image.imageUrl} alt={image.description} fill className="object-cover" />
                                                </CardContent>
                                                <CardDescription className="p-4 text-center">{image.description}</CardDescription>
                                            </Card>
                                            </div>
                                        </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselPrevious className="ml-14" />
                                    <CarouselNext className="mr-14" />
                                </Carousel>
                            </CardContent>
                        </Card>
                    )}

                    {worker.workHistory && worker.workHistory.length > 0 && (
                        <Card>
                            <CardHeader><CardTitle className="flex items-center gap-2"><Briefcase className="h-5 w-5 text-primary" /> Work History</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                {worker.workHistory.map((job, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="font-semibold">{job.duration}</div>
                                        <div>
                                            <h4 className="font-semibold">{job.jobTitle}</h4>
                                            <p className="text-sm text-muted-foreground">{job.company}</p>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}

                     <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-primary" /> Reviews</CardTitle></CardHeader>
                        <CardContent>
                           <ReviewSummary reviews={reviews} />
                           <div className="space-y-6 mt-6">
                                {reviews.map(review => (
                                    <div key={review.id} className="border-b pb-4">
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="flex items-center gap-0.5 text-amber-500">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : ''}`} />
                                                ))}
                                            </div>
                                            <p className="font-semibold text-sm">{review.providerName || 'A Provider'}</p>
                                        </div>
                                        <p className="text-muted-foreground italic">"{review.comment}"</p>
                                    </div>
                                ))}
                                {reviews.length === 0 && <p className="text-muted-foreground">No reviews yet.</p>}
                           </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
