import Link from 'next/link';
import { Gamepad2, Twitter, Youtube, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'Games', href: '/games' },
      { label: 'Videos', href: '/videos' },
      { label: 'News', href: '/news' },
      { label: 'Categories', href: '/categories' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Community', href: '/community' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-soft">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-primary" />
              <span className="font-display text-lg font-bold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">{siteConfig.description}</p>
            <div className="mt-6 flex gap-4">
              <a href={siteConfig.social.twitter} className="text-muted transition hover:text-primary" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href={siteConfig.social.discord} className="text-muted transition hover:text-primary" aria-label="Discord">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href={siteConfig.social.youtube} className="text-muted transition hover:text-primary" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted transition hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js, Three.js &amp; Prisma.</p>
        </div>
      </div>
    </footer>
  );
}
