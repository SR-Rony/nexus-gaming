import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${siteConfig.name} and our mission to spotlight the best games being made today.`,
};

export default function AboutPage() {
  return (
    <div className="container-page min-h-[70vh] pb-24 pt-32">
      <div className="mx-auto max-w-2xl">
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          About
        </p>
        <h1 className="mb-6 font-display text-4xl font-bold tracking-tight md:text-5xl">
          Built for players who care about craft.
        </h1>
        <p className="mb-4 leading-relaxed text-muted">
          {siteConfig.name} exists to spotlight games that push the medium forward — from
          AAA productions to the small studios quietly building something extraordinary.
          We cover releases, trailers, and the stories behind development, without the noise.
        </p>
        <p className="leading-relaxed text-muted">
          Every title on this platform is curated, and every screenshot, trailer, and system
          requirement is verified before it goes live. No filler. No clickbait. Just games worth
          your time.
        </p>
      </div>
    </div>
  );
}
