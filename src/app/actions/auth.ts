"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/server/db";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { generateRecoveryCodes, hashCode } from "@/lib/auth/codes";
import {
  createSession,
  destroySession,
  getSessionUser,
} from "@/lib/auth/session";

export type AuthActionState = {
  errors?: Record<string, string[] | undefined>;
  message?: string;
  success?: boolean;
  codes?: string[];
  email?: string;
  remaining?: number;
};

/** Keep redirect targets internal to the app. */
function safeNext(next: string | undefined): string {
  if (next && next.startsWith("/") && !next.startsWith("//")) {
    return next;
  }
  return "/account";
}

// ─────────────────────────────── Sign up ───────────────────────────────

const signupSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100),
  terms: z.literal("on", {
    errorMap: () => ({ message: "Please accept the terms to continue" }),
  }),
});

export async function signupAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = signupSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted fields.",
    };
  }

  const { name, email, password } = parsed.data;

  const existing = await db.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (existing) {
    return {
      errors: { email: ["An account with this email already exists"] },
      message: "Please fix the highlighted fields.",
    };
  }

  const passwordHash = await hashPassword(password);
  const codes = generateRecoveryCodes();

  const user = await db.$transaction(async (tx) => {
    const created = await tx.user.create({
      data: { name, email, passwordHash, passwordUpdatedAt: new Date() },
    });
    await tx.recoveryCode.createMany({
      data: codes.map((code) => ({
        userId: created.id,
        codeHash: hashCode(code),
      })),
    });
    return created;
  });

  await createSession({ id: user.id, name: user.name, email: user.email });

  return {
    success: true,
    codes,
    email,
    message: "Account created. Save your recovery codes below.",
  };
}

// ─────────────────────────────── Log in ────────────────────────────────

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
  next: z.string().optional(),
});

export async function loginAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted fields.",
    };
  }

  const { email, password, next } = parsed.data;

  const user = await db.user.findUnique({
    where: { email },
    select: { id: true, name: true, email: true, passwordHash: true },
  });

  if (!user?.passwordHash) {
    return { message: "Invalid email or password." };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return { message: "Invalid email or password." };
  }

  await createSession({ id: user.id, name: user.name, email: user.email });
  redirect(safeNext(next));
}

// ─────────────────────────── Recovery code login ───────────────────────

export async function loginWithCodeAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const code = String(formData.get("code") ?? "").trim();
  const next = String(formData.get("next") ?? "").trim() || undefined;

  if (!code) {
    return {
      errors: { code: ["Enter one of your recovery codes"] },
      message: "Please fix the highlighted fields.",
    };
  }

  const codeHash = hashCode(code);
  const user = await db.user.findFirst({
    where: { recoveryCodes: { some: { codeHash, usedAt: null } } },
    select: { id: true, name: true, email: true },
  });

  if (!user) {
    return {
      message: "This code is invalid or has already been used.",
    };
  }

  // Atomically consume the code so it can never be reused.
  const consumed = await db.recoveryCode.updateMany({
    where: { userId: user.id, codeHash, usedAt: null },
    data: { usedAt: new Date() },
  });

  if (consumed.count !== 1) {
    return {
      message: "This code was already used. Try another one from your list.",
    };
  }

  await createSession({ id: user.id, name: user.name, email: user.email });
  revalidatePath("/account");

  redirect(safeNext(next));
}

// ─────────────────────────────── Log out ───────────────────────────────

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}

// ─────────────────────── Regenerate recovery codes ─────────────────────

export async function regenerateCodesAction(): Promise<AuthActionState> {
  const session = await getSessionUser();
  if (!session) {
    return { message: "Your session expired. Please log in again." };
  }

  const codes = generateRecoveryCodes();

  await db.$transaction(async (tx) => {
    await tx.recoveryCode.deleteMany({ where: { userId: session.id } });
    await tx.recoveryCode.createMany({
      data: codes.map((code) => ({
        userId: session.id,
        codeHash: hashCode(code),
      })),
    });
  });

  revalidatePath("/account");

  return {
    success: true,
    codes,
    email: session.email,
    message: "New codes generated. Your previous codes no longer work.",
  };
}

// ─────────────────────────── Change password ───────────────────────────

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Enter your current password"),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters")
    .max(100),
});

export async function changePasswordAction(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const session = await getSessionUser();
  if (!session) {
    return { message: "Your session expired. Please log in again." };
  }

  const parsed = changePasswordSchema.safeParse(
    Object.fromEntries(formData.entries()),
  );

  if (!parsed.success) {
    return {
      errors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted fields.",
    };
  }

  const user = await db.user.findUnique({
    where: { id: session.id },
    select: { passwordHash: true },
  });

  if (!user?.passwordHash) {
    return { message: "No password is set for this account." };
  }

  const valid = await verifyPassword(
    parsed.data.currentPassword,
    user.passwordHash,
  );
  if (!valid) {
    return {
      errors: { currentPassword: ["Current password is incorrect"] },
      message: "Please fix the highlighted fields.",
    };
  }

  const passwordHash = await hashPassword(parsed.data.newPassword);
  await db.user.update({
    where: { id: session.id },
    data: { passwordHash, passwordUpdatedAt: new Date() },
  });

  return { success: true, message: "Password updated successfully." };
}
