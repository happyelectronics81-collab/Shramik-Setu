import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WorkerRegisterForm, ProviderRegisterForm } from '@/components/auth/RegisterForms';

export default function RegisterPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <Tabs defaultValue="worker" className="w-full max-w-2xl">
        <Card>
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">Create your Account</CardTitle>
                <CardDescription>Join Shramik Setu as a worker or a service provider.</CardDescription>
                <TabsList className="grid w-full grid-cols-2 mx-auto mt-4">
                    <TabsTrigger value="worker">I'm a Worker</TabsTrigger>
                    <TabsTrigger value="provider">I'm a Provider</TabsTrigger>
                </TabsList>
            </CardHeader>
            <CardContent>
                <TabsContent value="worker">
                    <WorkerRegisterForm />
                </TabsContent>
                <TabsContent value="provider">
                    <ProviderRegisterForm />
                </TabsContent>
                <div className="mt-6 text-center text-sm">
                    Already have an account?{' '}
                    <Link href="/login" className="font-semibold text-primary hover:underline">
                        Log in
                    </Link>
                </div>
            </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
