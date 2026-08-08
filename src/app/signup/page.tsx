import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import AuthShell from "@/components/auth/AuthShell";
import SignupForm from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Create an account | Servify",
  description:
    "Sign up for Servify and find trusted local professionals in minutes.",
};

export default async function SignupPage() {
  const session = await getSessionUser();
  if (session) {
    redirect("/account");
  }

  return (
    <AuthShell tagline="Find and book trusted local pros — in minutes.">
      <div className="mb-8">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">
          Create your account
        </h1>
        <p className="text-muted mt-1.5 text-sm">
          Free forever. You&apos;ll get one-time recovery codes on signup.
        </p>
      </div>
      <SignupForm />
    </AuthShell>
  );
}
