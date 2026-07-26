import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      providerId: string;
      userId?: string;
      userName?: string;
      rating: number;
      comment?: string;
    };
    const { providerId, userId, userName, rating, comment } = body;

    if (!providerId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Valid providerId and rating (1-5) are required' },
        { status: 400 }
      );
    }

    // Use a transaction to keep review list and aggregate provider ratings synchronized
    const result = await db.$transaction(async (tx) => {
      const review = await tx.review.create({
        data: {
          providerId,
          userId: userId ?? null,
          userName: userName ?? null,
          rating,
          comment,
        },
      });

      // Calculate new average rating
      const aggregate = await tx.review.aggregate({
        where: { providerId },
        _avg: { rating: true },
        _count: { rating: true },
      });

      await tx.provider.update({
        where: { id: providerId },
        data: {
          rating: aggregate._avg.rating ?? 0,
          reviewCount: aggregate._count.rating,
        },
      });

      return review;
    });

    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    console.error('Error submitting review:', error);
    return NextResponse.json(
      { error: 'Failed to submit review' },
      { status: 500 }
    );
  }
}
