// app/api/cities/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/server/db';

export async function GET() {
  try {
    const cities = await db.city.findMany({
      orderBy: { name: 'asc' },
      include: {
        areas: {
          select: {
            id: true,
            name: true,
            slug: true,
            premium: true,
          },
          orderBy: { name: 'asc' },
        },
      },
    });

    return NextResponse.json({ data: cities });
  } catch (error) {
    console.error('Error fetching cities:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cities' },
      { status: 500 }
    );
  }
}
