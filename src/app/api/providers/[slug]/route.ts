// app/api/providers/[slug]/route.ts
import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const provider = await db.provider.findUnique({
      where: { slug },
      include: {
        category: true,
        area: {
          include: {
            city: true,
          },
        },
        workingHours: true,
        galleryImages: true,
        services: {
          include: {
            service: true,
          },
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: { name: true, avatarUrl: true },
            },
          },
        },
      },
    });

    if (!provider) {
      return NextResponse.json({ error: 'Provider not found' }, { status: 404 });
    }

    return NextResponse.json({ data: provider });
  } catch (error) {
    console.error('Error fetching provider detail:', error);
    return NextResponse.json(
      { error: 'Failed to fetch provider detail' },
      { status: 500 }
    );
  }
}
