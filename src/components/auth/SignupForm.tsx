"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Eye, EyeOff, UserRound, Mail, Lock } from "lucide-react";
import { signupAction, type AuthActionState } from "@/app/actions/auth";
import { formatCodesFile } from "@/lib/auth/codes-file";
import RecoveryCodesView from "@/components/auth/RecoveryCodesView";

const initialState: AuthActionState = {};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-danger mt-1.5 text-xs font-medium" role="alert">
      {message}
    </p>
  );
}

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    signupAction,
    initialState,
  );
  const [showPassword, setShowPassword] = useState(false);

  const error = (field: string) => state.errors?.[field]?.[0];

  if (state.success && state.codes) {
    return (
      <RecoveryCodesView
        codes={state.codes}
        fileContent={formatCodesFile(state.email ?? "", state.codes)}
        continueHref="/account"
      />
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.message && (
        <p
          className="bg-danger/10 text-danger rounded-xl px-4 py-2.5 text-sm font-medium"
          role="alert"
        >
          {state.message}
        </p>
      )}

      <div>
        <label
          htmlFor="name"
          className="text-foreground mb-1.5 block text-sm font-medium"
        >
          Full name
        </label>
        <div className="relative">
          <UserRound
            className="text-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Ali Raza"
            aria-invalid={!!error("name")}
            aria-describedby={error("name") ? "signup-name-error" : undefined}
            className="border-border text-foreground placeholder:text-muted/70 focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white py-2.5 pr-3.5 pl-10 text-sm transition-all outline-none focus:ring-2"
          />
        </div>
        <FieldError id="signup-name-error" message={error("name")} />
      </div>

      <div>
        <label
          htmlFor="email"
          className="text-foreground mb-1.5 block text-sm font-medium"
        >
          Email address
        </label>
        <div className="relative">
          <Mail
            className="text-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!error("email")}
            aria-describedby={error("email") ? "signup-email-error" : undefined}
            className="border-border text-foreground placeholder:text-muted/70 focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white py-2.5 pr-3.5 pl-10 text-sm transition-all outline-none focus:ring-2"
          />
        </div>
        <FieldError id="signup-email-error" message={error("email")} />
      </div>

      <div>
        <label
          htmlFor="password"
          className="text-foreground mb-1.5 block text-sm font-medium"
        >
          Password
        </label>
        <div className="relative">
          <Lock
            className="text-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={!!error("password")}
            aria-describedby={
              error("password") ? "signup-password-error" : undefined
            }
            className="border-border text-foreground placeholder:text-muted/70 focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white py-2.5 pr-11 pl-10 text-sm transition-all outline-none focus:ring-2"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="text-muted hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
        <FieldError id="signup-password-error" message={error("password")} />
      </div>

      <div>
        <label className="text-muted flex items-start gap-2.5 text-sm">
          <input
            type="checkbox"
            name="terms"
            className="border-border accent-accent mt-0.5 h-4 w-4 rounded"
            aria-invalid={!!error("terms")}
          />
          <span>
            I agree to the{" "}
            <Link
              href="/terms"
              className="text-accent font-medium hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-accent font-medium hover:underline"
            >
              Privacy Policy
            </Link>
          </span>
        </label>
        <FieldError id="signup-terms-error" message={error("terms")} />
      </div>

      <Button
        type="submit"
        variant="primary"
        fullWidth
        isPending={isPending}
        className="mt-2"
      >
        Create account
      </Button>

      <p className="text-muted text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-accent hover:text-accent/80 font-semibold transition-colors"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
