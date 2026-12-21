'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] bg-background/98 backdrop-blur-xl md:hidden"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <span className="font-display text-lg font-bold">{siteConfig.name}</span>
        <button onClick={onClose} aria-label="Close menu" className="text-foreground">
          <X className="h-6 w-6" />
        </button>
      </div>
      <nav className="flex flex-col gap-2 px-6 py-8">
        {siteConfig.nav.map((item, i) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 + 0.1 }}
          >
            <Link
              href={item.href}
              onClick={onClose}
              className="block border-b border-border py-4 font-display text-2xl font-semibold"
            >
              {item.label}
            </Link>
          </motion.div>
        ))}
      </nav>
      <div className="px-6">
        <Link
          href="/games"
          onClick={onClose}
          className="block rounded-full bg-primary px-6 py-4 text-center text-sm font-semibold text-primary-foreground shadow-glow"
        >
          Play Now
        </Link>
      </div>
    </motion.div>
  );
}
