"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import type { Job, WorkerProfile } from '@/lib/types';
import { getMatchedWorkers } from '@/app/actions';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Loader2, Users } from 'lucide-react';

interface MatchedWorkersProps {
    job: Job;
}

type AIResult = {
    workerId: string; // This is the temporary ID from the AI
    matchScore: number;
    reason: string;
}

type MatchResult = AIResult & {
    profile: WorkerProfile;
}

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

export function MatchedWorkers({ job }: MatchedWorkersProps) {
    const [matches, setMatches] = useState<MatchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const findMatches = async () => {
        setIsLoading(true);
        setHasSearched(true);

        const db = getFirestore(app);
        const workersSnapshot = await getDocs(collection(db, 'users'));
        const allWorkers = workersSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }) as WorkerProfile)
            .filter(user => user.role === 'worker');

        // Create a map from a temporary index-based ID to the real worker object
        const workerMap = new Map<string, WorkerProfile>();
        const workerProfilesForAI = allWorkers.map((w, index) => {
            const tempId = `worker_${index}`;
            workerMap.set(tempId, w);
            return `Worker ID: ${tempId}, Skills: ${w.skills.join(', ')}, Location: ${w.location}, Bio: ${w.bio || 'Not provided'}`;
        });

        const { matches: aiMatches } = await getMatchedWorkers(job.description, workerProfilesForAI);
        
        const enrichedMatches = aiMatches
            .map((match: AIResult) => {
                const profile = workerMap.get(match.workerId);
                return profile ? { ...match, profile } : null;
            })
            .filter((m): m is MatchResult => m !== null)
            .sort((a, b) => b.matchScore - a.matchScore);

        setMatches(enrichedMatches);
        setIsLoading(false);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users className="h-6 w-6 text-primary" /> AI Recommended Workers</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p>Analyzing worker profiles...</p>
                    </div>
                ) : matches.length > 0 ? (
                    <div className="space-y-4">
                        {matches.map(match => (
                            <div key={match.profile.id} className="p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={match.profile.avatarUrl || `https://picsum.photos/seed/${match.profile.id}/100`} />
                                        <AvatarFallback>{getInitials(match.profile.name)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-grow">
                                        <Link href={`/workers/${match.profile.id}`} className="font-semibold hover:underline">{match.profile.name}</Link>
                                        <p className="text-sm text-muted-foreground">{match.profile.location}</p>
                                    </div>
                                    <Button asChild size="sm" variant="secondary">
                                        <Link href={`/workers/${match.profile.id}`}>View</Link>
                                    </Button>
                                </div>
                                <div className="mt-3">
                                    <div className="flex justify-between items-baseline mb-1">
                                         <p className="text-sm font-medium">Match Score</p>
                                         <p className="text-lg font-bold text-primary">{match.matchScore}%</p>
                                    </div>
                                    <Progress value={match.matchScore} className="h-2" />
                                    <p className="text-xs text-muted-foreground mt-2 italic">"{match.reason}"</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                     <div className="text-center space-y-4 py-4">
                        <p className="text-muted-foreground">
                            {hasSearched ? "No suitable workers found with AI." : "Let our AI find the best workers for this job."}
                        </p>
                        <Button onClick={findMatches} disabled={isLoading}>Find Matches</Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
