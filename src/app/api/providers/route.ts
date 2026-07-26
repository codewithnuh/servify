// app/api/providers/route.ts
import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';
import type { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    console.log(request.url);

    console.log(
      Object.fromEntries(new URL(request.url).searchParams.entries())
    );
    // Clean helper to extract non-empty strings
    const getCleanParam = (key: string) => {
      const val = searchParams.get(key);
      return val && val.trim() !== '' ? val.trim() : null;
    };

    const categorySlug = getCleanParam('category');
    const areaSlug = getCleanParam('area');
    const citySlug = getCleanParam('city');
    const minRating = getCleanParam('minRating');
    const search = getCleanParam('search');

    const verifiedParam = searchParams.get('verified');
    const featuredParam = searchParams.get('featured');

    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
    const limit = Math.max(1, parseInt(searchParams.get('limit') ?? '10', 10));
    console.log({limit})
    const skip = (page - 1) * limit;

    // Dynamic WHERE filter construction
    const where: Prisma.ProviderWhereInput = {};

    // 1. Filter by Category Slug
    if (categorySlug) {
      where.category = {
        slug: { equals: categorySlug, mode: 'insensitive' },
      };
    }

    // 2. Filter by Area or City
    if (areaSlug) {
      where.area = {
        slug: { equals: areaSlug, mode: 'insensitive' },
      };
    } else if (citySlug) {
      where.area = {
        city: {
          slug: { equals: citySlug, mode: 'insensitive' },
        },
      };
    }

    // 3. Boolean Filters (Only apply if explicitly provided in query)
    if (verifiedParam !== null && verifiedParam !== '') {
      where.verified = verifiedParam === 'true';
    }

    if (featuredParam !== null && featuredParam !== '') {
      where.featured = featuredParam === 'true';
    }

    // 4. Rating Filter
    if (minRating) {
      const parsedRating = parseFloat(minRating);
      if (!isNaN(parsedRating)) {
        where.rating = { gte: parsedRating };
      }
    }

    // 5. Keyword Search
    if (search) {
      where.OR = [
        { businessName: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }
    console.log("Search Params:", Object.fromEntries(searchParams.entries()));
    console.log("Where:", JSON.stringify(where, null, 2));
    const [providers, total] = await Promise.all([
      db.provider.findMany({
        where,
        take: limit,
        skip,
        orderBy: [{ featured: 'desc' }, { rating: 'desc' }],
        include: {
          category: { select: { id: true, name: true, slug: true } },
          area: {
            select: {
              id: true,
              name: true,
              slug: true,
              city: { select: { id: true, name: true, slug: true } },
            },
          },
          services: {
            include: {
              service: { select: { id: true, name: true } },
            },
          },
        },
      }),
      db.provider.count({ where }),
    ]);

    return NextResponse.json({
      data: providers,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching providers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch providers' },
      { status: 500 }
    );
  }
}
