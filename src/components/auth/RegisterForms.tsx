"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createUser } from '@/app/actions';
import { useAuth } from '@/context/auth-context';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const baseSchema = {
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().min(10, 'Invalid phone number'),
  location: z.string().min(2, 'Location is required'),
};

const workerSchema = z.object({
  ...baseSchema,
  skills: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'You have to select at least one skill.',
  }),
  otherSkill: z.string().optional(),
  role: z.literal('worker'),
});

const providerSchema = z.object({
  ...baseSchema,
  companyName: z.string().optional(),
  role: z.literal('provider'),
});

const SKILLS = [
  { id: 'plumbing', label: 'Plumbing' },
  { id: 'electrical', label: 'Electrical' },
  { id: 'carpentry', label: 'Carpentry' },
  { id: 'painting', label: 'Painting' },
  { id: 'cleaning', label: 'Cleaning' },
];

function WorkerRegisterForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { setUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof workerSchema>>({
    resolver: zodResolver(workerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      phone: '',
      location: '',
      skills: [],
      otherSkill: '',
      role: 'worker',
    },
  });

  async function onSubmit(values: z.infer<typeof workerSchema>) {
    setIsLoading(true);
    const finalSkills = values.otherSkill ? [...values.skills, values.otherSkill] : values.skills;
    const result = await createUser({ ...values, skills: finalSkills });

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Registration failed',
        description: result.error,
      });
      setIsLoading(false);
    } else {
      setUser(result.user!);
      toast({
        title: 'Registration successful!',
        description: 'Redirecting to your profile...',
      });
      router.push('/profile');
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="you@example.com" type="email" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 234 567 890" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
        </div>
        <FormField control={form.control} name="location" render={({ field }) => (
            <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="City, Country" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField
          control={form.control}
          name="skills"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="text-base">Skills</FormLabel>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {SKILLS.map((item) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="skills"
                  render={({ field }) => (
                    <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value?.includes(item.id)}
                          onCheckedChange={(checked) => {
                            return checked
                              ? field.onChange([...field.value, item.id])
                              : field.onChange(field.value?.filter((value) => value !== item.id));
                          }}
                        />
                      </FormControl>
                      <FormLabel className="font-normal">{item.label}</FormLabel>
                    </FormItem>
                  )}
                />
              ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField control={form.control} name="otherSkill" render={({ field }) => (
            <FormItem><FormLabel>Other Skill (Optional)</FormLabel><FormControl><Input placeholder="e.g., Masonry" {...field} /></FormControl><FormMessage /></FormItem>
        )} />

        <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Worker Account
        </Button>
      </form>
    </Form>
  );
}


function ProviderRegisterForm() {
    const router = useRouter();
    const { toast } = useToast();
    const { setUser } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof providerSchema>>({
        resolver: zodResolver(providerSchema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
            phone: '',
            location: '',
            companyName: '',
            role: 'provider',
        },
    });

    async function onSubmit(values: z.infer<typeof providerSchema>) {
        setIsLoading(true);
        const result = await createUser(values);

        if (result.error) {
            toast({
                variant: 'destructive',
                title: 'Registration failed',
                description: result.error,
            });
            setIsLoading(false);
        } else {
            setUser(result.user!);
            toast({
                title: 'Registration successful!',
                description: 'Redirecting to your profile...',
            });
            router.push('/profile');
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Jane Smith" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="you@company.com" type="email" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="password" render={({ field }) => (
                        <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 234 567 890" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                 <FormField control={form.control} name="location" render={({ field }) => (
                    <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="City, Country" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="companyName" render={({ field }) => (
                    <FormItem><FormLabel>Company Name (Optional)</FormLabel><FormControl><Input placeholder="Smith & Co." {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Provider Account
                </Button>
            </form>
        </Form>
    );
}

export { WorkerRegisterForm, ProviderRegisterForm };
