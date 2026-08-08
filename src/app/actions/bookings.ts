"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/server/db";
import { getSessionUser } from "@/lib/auth/session";

const createBookingSchema = z.object({
  providerId: z.string().min(1),
  userName: z.string().trim().min(2, "Enter your name").max(80),
  userPhone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Enter a valid phone number"),
  serviceName: z.string().trim().min(1, "Choose a service").max(120),
  scheduledAt: z.string().min(1, "Pick a date and time"),
  price: z.coerce.number().int().nonnegative(),
  address: z.string().trim().min(5, "Enter your service address").max(300),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export type CreateBookingState = {
  errors?: Record<string, string[] | undefined>;
  message?: string;
};

export async function createBooking(
  _prev: CreateBookingState,
  formData: FormData,
): Promise<CreateBookingState> {
  const raw = Object.fromEntries(formData.entries());

  const parsed = createBookingSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted fields.",
    };
  }

  const data = parsed.data;
  const scheduledAt = new Date(data.scheduledAt);

  if (
    Number.isNaN(scheduledAt.getTime()) ||
    scheduledAt.getTime() <= Date.now()
  ) {
    return {
      errors: { scheduledAt: ["Pick a future date and time"] },
      message: "Please fix the highlighted fields.",
    };
  }

  // Make sure the provider actually exists (validates the FK)
  const provider = await db.provider.findUnique({
    where: { id: data.providerId },
    select: { id: true, slug: true },
  });

  if (!provider) {
    return { message: "This professional is no longer available." };
  }

  const session = await getSessionUser();

  const booking = await db.booking.create({
    data: {
      providerId: data.providerId,
      userId: session?.id ?? null,
      userName: data.userName,
      userPhone: data.userPhone,
      serviceName: data.serviceName,
      scheduledAt,
      price: data.price,
      address: data.address,
      notes: data.notes || null,
      status: "pending",
    },
  });

  revalidatePath(`/provider/${provider.slug}`);
  revalidatePath(`/provider/${provider.slug}/book`);
  redirect(`/booking/success?id=${booking.id}`);
}
