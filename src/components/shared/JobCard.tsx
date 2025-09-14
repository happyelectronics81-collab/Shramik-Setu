import Link from 'next/link';
import type { Job } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase } from 'lucide-react';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const companyName = job.provider?.companyName || job.provider?.name || 'A Provider';
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-xl leading-tight">{job.title}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-2">
            <Briefcase className="h-4 w-4" />
            <span>{companyName}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <MapPin className="h-4 w-4 mr-2" />
          <span>{job.location}</span>
        </div>
        <div className="space-y-2">
            <p className="text-sm text-foreground line-clamp-3">{job.description}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {job.requiredSkills.slice(0, 4).map(skill => (
            <Badge key={skill} variant="secondary">{skill}</Badge>
          ))}
          {job.requiredSkills.length > 4 && (
            <Badge variant="outline">+{job.requiredSkills.length - 4} more</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/jobs/${job.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
