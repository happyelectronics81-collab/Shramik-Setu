"use client";

import Link from 'next/link';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/layout/Logo';
import { UserNav } from '@/components/layout/UserNav';
import { Skeleton } from '@/components/ui/skeleton';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, HardHat } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/jobs', label: 'Jobs' },
  { href: '/workers', label: 'Find Workers' },
];

export function Header() {
  const { user, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        <div className="md:hidden">
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
               <div className="px-4 py-6">
                 <Link href="/" className="flex items-center gap-2 mb-8">
                  <HardHat className="h-7 w-7 text-primary" />
                  <span className="font-bold text-lg">Shramik Setu</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map(link => (
                    <Link key={link.href} href={link.href} className="text-lg font-medium text-muted-foreground hover:text-foreground">
                      {link.label}
                    </Link>
                  ))}
                   {user?.role === 'provider' && (
                    <Link href="/post-job" className="text-lg font-medium text-muted-foreground hover:text-foreground">
                      Post a Job
                    </Link>
                  )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Can add search bar here if needed */}
          </div>
          <nav className="hidden md:flex items-center gap-4">
             {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            {user?.role === 'provider' && (
              <Button asChild>
                <Link href="/post-job">Post a Job</Link>
              </Button>
            )}
          </nav>
          <div className="flex items-center gap-2">
            {loading ? (
              <>
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-10 w-10 rounded-full" />
              </>
            ) : user ? (
              <UserNav user={user} />
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/login">Log In</Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
