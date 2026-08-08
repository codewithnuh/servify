"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  CalendarDays,
  KeyRound,
  LogOut,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";
import {
  changePasswordAction,
  logoutAction,
  regenerateCodesAction,
  type AuthActionState,
} from "@/app/actions/auth";
import { formatCodesFile } from "@/lib/auth/codes-file";
import { formatDate, formatPrice } from "@/lib/format";
import RecoveryCodesView from "@/components/auth/RecoveryCodesView";

const initialState: AuthActionState = {};

type Booking = {
  id: string;
  serviceName: string | null;
  status: string;
  scheduledAt: Date;
  price: number;
  address: string;
  provider: { businessName: string; slug: string };
};

interface AccountDashboardProps {
  user: {
    id: string;
    name: string;
    email: string;
    memberSince: Date;
    hasPassword: boolean;
  };
  recovery: { total: number; used: number; remaining: number };
  bookings: Booking[];
}

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  in_progress: "bg-indigo-50 text-indigo-700 border-indigo-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
  refunded: "bg-gray-50 text-gray-600 border-gray-200",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export default function AccountDashboard({
  user,
  recovery,
  bookings,
}: AccountDashboardProps) {
  const [passwordState, passwordAction, passwordPending] = useActionState(
    changePasswordAction,
    initialState,
  );
  const [codesState, codesAction, codesPending] = useActionState(
    regenerateCodesAction,
    initialState,
  );

  const regeneratedCodes =
    codesState.success && codesState.codes ? codesState.codes : null;

  const passError = (field: string) => passwordState.errors?.[field]?.[0];
  const initial = user.name.trim().charAt(0).toUpperCase() || "U";

  const percentRemaining =
    recovery.total > 0
      ? Math.round((recovery.remaining / recovery.total) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-accent flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-sm">
            {initial}
          </div>
          <div>
            <h1 className="text-foreground text-xl font-bold">{user.name}</h1>
            <p className="text-muted text-sm">{user.email}</p>
            <p className="text-muted mt-0.5 flex items-center gap-1.5 text-xs">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Member since {formatDate(user.memberSince)}
            </p>
          </div>
        </div>
        <form action={logoutAction}>
          <Button type="submit" variant="ghost" size="sm">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </Button>
        </form>
      </div>

      {/* Recovery codes */}
      <section className="mt-10">
        <div className="border-border rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <KeyRound className="text-accent h-5 w-5" aria-hidden="true" />
            <h2 className="text-foreground text-base font-bold">
              Recovery codes
            </h2>
          </div>
          <p className="text-muted mt-2 text-sm leading-relaxed">
            One-time codes that let you back into your account if you can&apos;t
            use your password. Each code works once — when they&apos;re all
            used, generate a fresh set below.
          </p>

          {recovery.remaining > 0 ? (
            <div className="mt-5">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-foreground font-semibold">
                  {recovery.remaining} of {recovery.total} codes remaining
                </span>
                <span className="text-muted text-xs">{recovery.used} used</span>
              </div>
              <div
                className="bg-foreground/10 mt-2 h-2 w-full overflow-hidden rounded-full"
                role="progressbar"
                aria-valuenow={recovery.remaining}
                aria-valuemin={0}
                aria-valuemax={recovery.total}
              >
                <div
                  className={`h-full rounded-full transition-all ${
                    percentRemaining <= 30 ? "bg-amber-500" : "bg-accent"
                  }`}
                  style={{ width: `${percentRemaining}%` }}
                />
              </div>
              {percentRemaining <= 30 && (
                <p className="mt-2 text-xs font-medium text-amber-600">
                  You&apos;re running low. Download a fresh set soon.
                </p>
              )}
            </div>
          ) : (
            <div
              className="border-danger/30 bg-danger/10 text-danger mt-5 rounded-xl border px-4 py-3 text-sm font-medium"
              role="alert"
            >
              All of your recovery codes have been used. Generate a new set to
              keep your account recoverable.
            </div>
          )}

          {regeneratedCodes ? (
            <div className="border-border mt-6 border-t pt-6">
              <RecoveryCodesView
                codes={regeneratedCodes}
                fileContent={formatCodesFile(user.email, regeneratedCodes)}
                continueHref="/account"
                regenerated
                title="Your new recovery codes"
              />
            </div>
          ) : (
            <form action={codesAction} className="mt-5">
              {codesState.message && !codesState.success && (
                <p
                  className="text-danger mb-3 text-sm font-medium"
                  role="alert"
                >
                  {codesState.message}
                </p>
              )}
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                isPending={codesPending}
              >
                <RefreshCcw className="h-4 w-4" aria-hidden="true" />
                {recovery.remaining > 0
                  ? "Regenerate codes"
                  : "Generate new codes"}
              </Button>
              <p className="text-muted mt-3 text-xs leading-relaxed">
                Regenerating invalidates every existing code and creates a fresh
                set that you can download immediately.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Change password */}
      <section className="mt-8">
        <div className="border-border rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="text-accent h-5 w-5" aria-hidden="true" />
            <h2 className="text-foreground text-base font-bold">
              Change password
            </h2>
          </div>
          <p className="text-muted mt-2 text-sm">
            There&apos;s no password reset — keep it memorable, or rely on your
            recovery codes.
          </p>

          <form
            action={passwordAction}
            className="mt-5 max-w-md space-y-4"
            noValidate
          >
            {passwordState.message && (
              <p
                className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                  passwordState.success
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-danger/10 text-danger"
                }`}
                role="alert"
              >
                {passwordState.message}
              </p>
            )}

            <div>
              <label
                htmlFor="currentPassword"
                className="text-foreground mb-1.5 block text-sm font-medium"
              >
                Current password
              </label>
              <input
                id="currentPassword"
                name="currentPassword"
                type="password"
                autoComplete="current-password"
                aria-invalid={!!passError("currentPassword")}
                className="border-border text-foreground focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
              />
              {passError("currentPassword") && (
                <p
                  className="text-danger mt-1.5 text-xs font-medium"
                  role="alert"
                >
                  {passError("currentPassword")}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="newPassword"
                className="text-foreground mb-1.5 block text-sm font-medium"
              >
                New password
              </label>
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                aria-invalid={!!passError("newPassword")}
                className="border-border text-foreground focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-all outline-none focus:ring-2"
              />
              {passError("newPassword") && (
                <p
                  className="text-danger mt-1.5 text-xs font-medium"
                  role="alert"
                >
                  {passError("newPassword")}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="sm"
              isPending={passwordPending}
            >
              Update password
            </Button>
          </form>
        </div>
      </section>

      {/* Bookings */}
      <section className="mt-8">
        <div className="border-border rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-foreground text-base font-bold">My bookings</h2>

          {bookings.length === 0 ? (
            <div className="bg-foreground/5 mt-4 rounded-xl px-4 py-10 text-center">
              <p className="text-foreground text-sm font-medium">
                No bookings yet
              </p>
              <p className="text-muted mt-1 text-sm">
                When you request a booking while logged in, it shows up here.
              </p>
              <Link
                href="/search"
                className="text-accent hover:text-accent/80 mt-4 inline-block text-sm font-semibold transition-colors"
              >
                Find a professional →
              </Link>
            </div>
          ) : (
            <ul className="divide-border/70 mt-4 divide-y">
              {bookings.map((booking) => (
                <li
                  key={booking.id}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <Link
                      href={`/provider/${booking.provider.slug}`}
                      className="text-foreground hover:text-accent text-sm font-semibold transition-colors"
                    >
                      {booking.provider.businessName}
                    </Link>
                    <p className="text-muted mt-0.5 text-xs">
                      {booking.serviceName ?? "General service"} ·{" "}
                      {formatDate(booking.scheduledAt)} ·{" "}
                      {formatPrice(booking.price)}
                    </p>
                    <p className="text-muted/80 mt-0.5 text-xs">
                      {booking.address}
                    </p>
                  </div>
                  <span
                    className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      statusStyles[booking.status] ?? statusStyles.pending
                    }`}
                  >
                    {statusLabels[booking.status] ?? booking.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
