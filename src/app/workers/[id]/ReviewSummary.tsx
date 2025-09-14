"use client";

import { useState } from 'react';
import type { Review } from '@/lib/types';
import { getReviewSummary } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"


interface ReviewSummaryProps {
    reviews: Review[];
}

export function ReviewSummary({ reviews }: ReviewSummaryProps) {
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSummarize = async () => {
        setIsLoading(true);
        const reviewTexts = reviews.map(r => r.comment);
        const result = await getReviewSummary(reviewTexts);
        setSummary(result.summary);
        setIsLoading(false);
    }
    
    if (reviews.length === 0) {
        return null;
    }

    if(summary) {
        return (
             <Alert>
                <Sparkles className="h-4 w-4" />
                <AlertTitle>AI Review Summary</AlertTitle>
                <AlertDescription>
                    {summary}
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <div className="flex justify-center my-4">
            <Button onClick={handleSummarize} disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                Summarize Reviews with AI
            </Button>
        </div>
    );
}
