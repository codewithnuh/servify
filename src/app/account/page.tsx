import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { db } from "@/server/db";
import AccountDashboard from "@/components/account/AccountDashboard";

export const metadata: Metadata = {
  title: "My account | Servify",
  description: "Manage your Servify account, password, and recovery codes.",
};

export default async function AccountPage() {
  const session = await getSessionUser();
  if (!session) {
    redirect("/login");
  }

  const [user, codeCounts, bookings] = await Promise.all([
    db.user.findUnique({
      where: { id: session.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        passwordHash: true,
      },
    }),
    db.recoveryCode.groupBy({
      by: ["usedAt"],
      where: { userId: session.id },
      _count: { _all: true },
    }),
    db.booking.findMany({
      where: { userId: session.id },
      orderBy: { createdAt: "desc" },
      take: 12,
      select: {
        id: true,
        serviceName: true,
        status: true,
        scheduledAt: true,
        price: true,
        address: true,
        provider: { select: { businessName: true, slug: true } },
      },
    }),
  ]);

  if (!user) {
    redirect("/login");
  }

  const totalCodes = codeCounts.reduce((sum, g) => sum + g._count._all, 0);
  const usedCodes = codeCounts
    .filter((g) => g.usedAt !== null)
    .reduce((sum, g) => sum + g._count._all, 0);
  const remainingCodes = totalCodes - usedCodes;

  return (
    <AccountDashboard
      user={{
        id: user.id,
        name: user.name,
        email: user.email,
        memberSince: user.createdAt,
        hasPassword: Boolean(user.passwordHash),
      }}
      recovery={{
        total: totalCodes,
        used: usedCodes,
        remaining: remainingCodes,
      }}
      bookings={bookings}
    />
  );
}
