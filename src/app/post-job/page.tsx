"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createJob, getSkillSuggestions } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Lightbulb, X } from 'lucide-react';

const jobSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  location: z.string().min(2, 'Location is required'),
  requiredSkills: z.array(z.string()).min(1, 'At least one skill is required'),
});

export default function PostJobPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { toast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const form = useForm<z.infer<typeof jobSchema>>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: '',
      description: '',
      location: user?.location || '',
      requiredSkills: [],
    },
  });
  
  const currentSkills = form.watch('requiredSkills');

  if (loading) {
    return <div className="container py-12"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div>;
  }

  if (!user || user.role !== 'provider') {
    router.replace('/');
    return null;
  }

  const handleSuggestSkills = async () => {
    const description = form.getValues('description');
    if (!description) {
        toast({ variant: 'destructive', title: 'Please enter a job description first.' });
        return;
    }
    setIsSuggesting(true);
    const { suggestions } = await getSkillSuggestions(description);
    setSuggestions(suggestions.filter(s => !currentSkills.includes(s)));
    setIsSuggesting(false);
  }
  
  const addSkill = (skill: string) => {
    if (!currentSkills.includes(skill)) {
      form.setValue('requiredSkills', [...currentSkills, skill]);
      setSuggestions(suggestions.filter(s => s !== skill));
    }
  }

  const removeSkill = (skillToRemove: string) => {
    form.setValue('requiredSkills', currentSkills.filter(skill => skill !== skillToRemove));
  }


  async function onSubmit(values: z.infer<typeof jobSchema>) {
    setIsSubmitting(true);
    const result = await createJob(values, user!.id);
    setIsSubmitting(false);

    if (result.error) {
      toast({ variant: 'destructive', title: 'Failed to post job', description: result.error });
    } else {
      toast({ title: 'Job posted successfully!', description: 'Your job is now live.' });
      router.push(`/jobs/${result.jobId}`);
    }
  }

  return (
    <div className="container py-12">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Post a New Job</CardTitle>
          <CardDescription>Fill out the details below to find the perfect worker for your needs.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input placeholder="e.g., Leaky Faucet Repair" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Job Description</FormLabel><FormControl><Textarea placeholder="Describe the work to be done..." rows={6} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="location" render={({ field }) => (
                <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="City, State" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              
              <FormItem>
                <FormLabel>Required Skills</FormLabel>
                <div className="flex flex-wrap items-center gap-2 p-2 border rounded-md min-h-[40px]">
                  {currentSkills.map(skill => (
                    <Badge key={skill} variant="secondary" className="text-sm py-1">
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="ml-2 rounded-full hover:bg-background/50 p-0.5">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                   <FormField control={form.control} name="requiredSkills" render={({ field }) => (
                    <Input 
                      className="flex-grow border-none shadow-none focus-visible:ring-0 h-auto p-0 m-0"
                      placeholder={currentSkills.length === 0 ? "Add skills..." : ""}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                            e.preventDefault();
                            addSkill(e.currentTarget.value.trim());
                            e.currentTarget.value = '';
                        }
                      }}
                    />
                  )} />
                </div>
                 <FormMessage />
                <div className="mt-2 flex items-start gap-4">
                  <Button type="button" size="sm" variant="outline" onClick={handleSuggestSkills} disabled={isSuggesting}>
                    {isSuggesting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Lightbulb className="mr-2 h-4 w-4" />}
                    Suggest Skills with AI
                  </Button>
                  {suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {suggestions.map(s => (
                            <Badge key={s} className="cursor-pointer" onClick={() => addSkill(s)}>{s}</Badge>
                        ))}
                    </div>
                  )}
                </div>
              </FormItem>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Post Job
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
