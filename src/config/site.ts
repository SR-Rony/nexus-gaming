export const siteConfig = {
  name: 'NEXUS',
  tagline: 'Enter the Next Generation',
  description:
    'NEXUS is a premium gaming platform showcasing the latest releases, trailers, and news across every major platform.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  nav: [
    { label: 'Games', href: '/games' },
    { label: 'Videos', href: '/videos' },
    { label: 'News', href: '/news' },
    { label: 'About', href: '/about' },
  ],
  social: {
    twitter: 'https://twitter.com/nexusgaming',
    discord: 'https://discord.gg/nexusgaming',
    youtube: 'https://youtube.com/@nexusgaming',
  },
};

export type SiteConfig = typeof siteConfig;
