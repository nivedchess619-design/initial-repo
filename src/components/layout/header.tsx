'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/story', label: 'Our Story' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/facilities', label: 'Facilities' },
  { href: '/dining', label: 'Dining' },
  { href: '/city-guide', label: 'City Guide' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed w-full z-50 transition-all duration-300',
        isScrolled
          ? 'bg-card/90 backdrop-blur-sm shadow-md'
          : 'bg-gradient-to-b from-black/50 to-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-shrink-0">
            <Link
              href="/"
              className={cn(
                'text-2xl font-bold tracking-widest uppercase border-2 px-3 py-1 transition-colors',
                isScrolled
                  ? 'text-primary border-primary/50 hover:border-primary'
                  : 'text-white border-primary/50 hover:border-primary'
              )}
            >
              Suryavanshi
            </Link>
          </div>

          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 text-lg font-medium transition-colors',
                    isScrolled
                      ? 'text-foreground hover:text-primary'
                      : 'text-gray-200 hover:text-primary'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-6 py-2.5 rounded-sm font-semibold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-accent/20"
            >
              <Link href="#booking">Book Now</Link>
            </Button>
          </div>

          <div className="-mr-2 flex md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/20">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open main menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card w-full">
                <div className="flex flex-col h-full p-6">
                    <div className="flex justify-between items-center mb-8">
                        <Link href="/" className="text-xl font-bold tracking-widest uppercase text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                            Suryavanshi
                        </Link>
                        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                            <X className="h-6 w-6" />
                        </Button>
                    </div>

                    <nav className="flex flex-col space-y-6 text-center">
                    {navLinks.map((link) => (
                        <Link
                        key={link.href}
                        href={link.href}
                        className="text-2xl font-medium text-foreground hover:text-primary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                        >
                        {link.label}
                        </Link>
                    ))}
                    </nav>
                    <div className="mt-auto">
                    <Button
                        asChild
                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-4 text-lg font-semibold"
                    >
                        <Link href="#booking" onClick={() => setIsMobileMenuOpen(false)}>Book Now</Link>
                    </Button>
                    </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
