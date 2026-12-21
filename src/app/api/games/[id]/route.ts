import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const game = await prisma.game.findFirst({
    where: { OR: [{ id: params.id }, { slug: params.id }] },
    include: {
      genres: { include: { genre: true } },
      platforms: { include: { platform: true } },
      images: { orderBy: { order: 'asc' } },
      videos: { orderBy: { order: 'asc' } },
      features: true,
      requirements: true,
    },
  });

  if (!game) {
    return NextResponse.json({ error: 'Game not found' }, { status: 404 });
  }

  return NextResponse.json(game);
}
