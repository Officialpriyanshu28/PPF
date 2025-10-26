import { Landmark } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="flex items-center gap-2">
          <Landmark className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-xl font-bold text-foreground">
            Samriddhi Sahayak
          </h1>
        </div>
      </div>
    </header>
  );
}
