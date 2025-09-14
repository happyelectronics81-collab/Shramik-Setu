import Link from 'next/link';
import { HardHat } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2" aria-label="Back to homepage">
      <HardHat className="h-8 w-8 text-primary" />
      <span className="hidden font-bold sm:inline-block font-headline text-xl">
        Shramik Setu
      </span>
    </Link>
  );
}
