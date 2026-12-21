'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Search, Gamepad2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/config/site';
import { GlobalSoundControl } from '@/components/audio/AudioProvider';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled ? 'glass py-3 shadow-lg shadow-black/20' : 'bg-transparent py-5'
        )}
        style={{ paddingTop: scrolled ? undefined : 'env(safe-area-inset-top, 0px)' }}
      >
        <nav className="container-page flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <Gamepad2 className="h-6 w-6 text-primary transition group-hover:drop-shadow-glow" />
            <span className="font-display text-lg font-bold tracking-wide">
              {siteConfig.name}
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted transition hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/search"
              aria-label="Search"
              className="text-muted transition hover:text-foreground"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <GlobalSoundControl />
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="text-foreground md:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
            <Link
              href="/games"
              className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow-sm transition hover:shadow-glow md:inline-block"
            >
              Play Now
            </Link>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
