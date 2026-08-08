import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in | Servify",
  description: "Log in to Servify to manage your bookings and account.",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getSessionUser();
  if (session) {
    redirect("/account");
  }

  const { next } = await searchParams;

  return (
    <AuthShell tagline="Welcome back. Your trusted pros are waiting.">
      <div className="mb-8">
        {next && (
          <p className="bg-accent/10 text-accent mb-4 rounded-xl px-4 py-2.5 text-sm font-medium">
            Please log in to continue to your account page.
          </p>
        )}
        <h1 className="text-foreground text-2xl font-bold tracking-tight">
          Log in to Servify
        </h1>
        <p className="text-muted mt-1.5 text-sm">
          Manage bookings, reviews, and your recovery codes in one place.
        </p>
      </div>
      <LoginForm />
    </AuthShell>
  );
}
