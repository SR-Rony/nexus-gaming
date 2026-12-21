import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { siteConfig } from '@/config/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [games, news, videos] = await Promise.all([
    prisma.game.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.newsArticle.findMany({ select: { slug: true, updatedAt: true } }),
    prisma.video.findMany({ select: { slug: true, publishedAt: true } }),
  ]).catch(() => [[], [], []] as const);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: 'daily', priority: 1 },
    { url: `${siteConfig.url}/games`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${siteConfig.url}/news`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${siteConfig.url}/videos`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: 'monthly', priority: 0.3 },
  ];

  return [
    ...staticRoutes,
    ...games.map((g) => ({
      url: `${siteConfig.url}/games/${g.slug}`,
      lastModified: g.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...news.map((n) => ({
      url: `${siteConfig.url}/news/${n.slug}`,
      lastModified: n.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    ...videos.map((v) => ({
      url: `${siteConfig.url}/videos/${v.slug}`,
      lastModified: v.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];
}
