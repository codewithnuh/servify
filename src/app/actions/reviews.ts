"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/server/db";
import { getSessionUser } from "@/lib/auth/session";

const createReviewSchema = z.object({
  providerId: z.string().min(1),
  userName: z.string().trim().min(2, "Enter your name").max(80),
  rating: z.coerce.number().int().min(1, "Select a rating").max(5),
  comment: z.string().trim().min(3, "Tell us a little more").max(600),
});

export type CreateReviewState = {
  errors?: Record<string, string[] | undefined>;
  message?: string;
};

export async function createReview(
  _prev: CreateReviewState,
  formData: FormData,
): Promise<CreateReviewState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = createReviewSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted fields.",
    };
  }

  const { providerId, userName, rating, comment } = parsed.data;
  const session = await getSessionUser();

  // Keep review list and the provider's aggregate rating in sync
  const result = await db.$transaction(async (tx) => {
    const review = await tx.review.create({
      data: {
        providerId,
        userId: session?.id ?? null,
        userName,
        rating,
        comment,
      },
    });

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

  const provider = await db.provider.findUnique({
    where: { id: providerId },
    select: { slug: true },
  });

  if (provider) {
    revalidatePath(`/provider/${provider.slug}`);
  }

  return { message: `Thanks, ${result.userName}! Your review is live.` };
}
