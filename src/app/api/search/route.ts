import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim();
  if (!q || q.length < 2) {
    return NextResponse.json({ games: [], news: [], videos: [] });
  }

  const [games, news, videos] = await Promise.all([
    prisma.game.findMany({
      where: { title: { contains: q, mode: 'insensitive' } },
      take: 6,
      select: { id: true, title: true, slug: true, coverImage: true },
    }),
    prisma.newsArticle.findMany({
      where: { title: { contains: q, mode: 'insensitive' } },
      take: 6,
      select: { id: true, title: true, slug: true, coverImage: true },
    }),
    prisma.video.findMany({
      where: { title: { contains: q, mode: 'insensitive' } },
      take: 6,
      select: { id: true, title: true, slug: true, poster: true },
    }),
  ]);

  return NextResponse.json({ games, news, videos });
}
