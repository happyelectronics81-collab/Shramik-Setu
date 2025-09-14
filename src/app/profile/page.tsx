"use client";

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { WorkerProfile, ProviderProfile } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, Mail, Phone, MapPin, Building, Wrench } from 'lucide-react';
import { format } from 'date-fns';

const getInitials = (name: string) => {
  if (!name) return '';
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function WorkerProfileDetails({ user }: { user: WorkerProfile }) {
  return (
    <CardContent>
        <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center"><Wrench className="mr-2 h-5 w-5 text-primary" /> Skills</h3>
            <div className="flex flex-wrap gap-2">
                {user.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </div>
             <h3 className="font-semibold text-lg flex items-center pt-4">About Me</h3>
             <p className="text-muted-foreground">{user.bio || "No biography provided."}</p>
        </div>
    </CardContent>
  );
}

function ProviderProfileDetails({ user }: { user: ProviderProfile }) {
  return (
    <CardContent>
      {user.companyName && (
        <div className="flex items-center text-lg">
            <Building className="mr-2 h-5 w-5 text-primary"/>
            <span className="font-semibold">{user.companyName}</span>
        </div>
      )}
    </CardContent>
  );
}

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return <div className="flex justify-center items-center h-[calc(100vh-4rem)]"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!user) {
    router.replace('/login');
    return null;
  }
  
  const joinedDate = user.createdAt ? format(user.createdAt.toDate(), 'MMMM yyyy') : 'N/A';

  return (
    <div className="container py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="bg-muted/30 p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
                 <Avatar className="h-28 w-28 border-4 border-background">
                    <AvatarImage src={user.avatarUrl || `https://picsum.photos/seed/${user.id}/200`} alt={user.name} data-ai-hint="professional portrait" />
                    <AvatarFallback className="text-4xl">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left">
                    <CardTitle className="text-3xl font-headline">{user.name}</CardTitle>
                    <Badge className="mt-2 capitalize">{user.role}</Badge>
                    <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-muted-foreground mt-4">
                        <div className="flex items-center"><MapPin className="mr-2 h-4 w-4" /> {user.location}</div>
                        <div className="flex items-center"><Mail className="mr-2 h-4 w-4" /> {user.email}</div>
                        <div className="flex items-center"><Phone className="mr-2 h-4 w-4" /> {user.phone}</div>
                    </div>
                     <p className="text-sm text-muted-foreground mt-2">Joined in {joinedDate}</p>
                </div>
                 <div className="md:ml-auto">
                    <Button>Edit Profile</Button>
                </div>
            </div>
        </CardHeader>
        
        {user.role === 'worker' ? (
          <WorkerProfileDetails user={user as WorkerProfile} />
        ) : (
          <ProviderProfileDetails user={user as ProviderProfile} />
        )}
      </Card>
    </div>
  );
}
