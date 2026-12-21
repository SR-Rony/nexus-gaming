import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

const querySchema = z.object({
  genre: z.string().optional(),
  platform: z.string().optional(),
  sort: z.enum(['newest', 'rating', 'trending']).optional().default('newest'),
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(50).optional().default(20),
});

export async function GET(req: NextRequest) {
  const parsed = querySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { genre, platform, sort, page, pageSize } = parsed.data;

  const where = {
    ...(genre ? { genres: { some: { genre: { slug: genre } } } } : {}),
    ...(platform ? { platforms: { some: { platform: { slug: platform } } } } : {}),
  };

  const orderBy =
    sort === 'trending' ? { trending: 'desc' as const } : sort === 'rating' ? { rating: 'desc' as const } : { releaseDate: 'desc' as const };

  const [items, total] = await Promise.all([
    prisma.game.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        title: true,
        slug: true,
        coverImage: true,
        rating: true,
        status: true,
        genres: { select: { genre: { select: { name: true, slug: true } } } },
        platforms: { select: { platform: { select: { name: true, slug: true } } } },
      },
    }),
    prisma.game.count({ where }),
  ]);

  return NextResponse.json({
    items,
    pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}
