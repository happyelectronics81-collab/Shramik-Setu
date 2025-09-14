import Link from 'next/link';
import Image from 'next/image';
import type { WorkerProfile } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Star } from 'lucide-react';

interface WorkerCardProps {
  worker: WorkerProfile;
}

export function WorkerCard({ worker }: WorkerCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
  
  const averageRating = worker.reviews && worker.reviews.length > 0 
    ? (worker.reviews.reduce((acc, review) => acc + review.rating, 0) / worker.reviews.length).toFixed(1)
    : 'N/A';

  return (
    <Card className="flex flex-col h-full text-center hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="items-center">
        <Avatar className="h-24 w-24">
            <AvatarImage src={worker.avatarUrl || `https://picsum.photos/seed/${worker.id}/200`} alt={worker.name} data-ai-hint="professional portrait" />
            <AvatarFallback>{getInitials(worker.name)}</AvatarFallback>
        </Avatar>
        <CardTitle className="font-headline text-xl pt-4">{worker.name}</CardTitle>
        <CardDescription className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {worker.location}
        </CardDescription>
        <div className="flex items-center gap-1 text-amber-500 pt-1">
            <Star className="w-5 h-5 fill-current" />
            <span className="text-base font-bold text-foreground">{averageRating}</span>
            <span className="text-sm text-muted-foreground">({worker.reviews?.length ?? 0} reviews)</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap justify-center gap-2">
          {worker.skills.slice(0, 4).map(skill => (
            <Badge key={skill} variant="secondary">{skill}</Badge>
          ))}
           {worker.skills.length > 4 && (
            <Badge variant="outline">+{worker.skills.length - 4} more</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/workers/${worker.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
