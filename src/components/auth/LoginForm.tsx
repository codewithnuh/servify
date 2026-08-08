"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@heroui/react";
import { Eye, EyeOff, KeyRound, Mail, Lock } from "lucide-react";
import {
  loginAction,
  loginWithCodeAction,
  type AuthActionState,
} from "@/app/actions/auth";

const initialState: AuthActionState = {};

const inputClass =
  "w-full rounded-xl border border-border bg-white py-2.5 pl-10 pr-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? undefined;

  const [mode, setMode] = useState<"password" | "code">("password");
  const [showPassword, setShowPassword] = useState(false);

  const [passwordState, passwordAction, passwordPending] = useActionState(
    loginAction,
    initialState,
  );
  const [codeState, codeAction, codePending] = useActionState(
    loginWithCodeAction,
    initialState,
  );

  const isPasswordMode = mode === "password";
  const state = isPasswordMode ? passwordState : codeState;
  const error = (field: string) => state.errors?.[field]?.[0];

  return (
    <div>
      {/* Mode switcher */}
      <div className="bg-foreground/5 mb-6 grid grid-cols-2 gap-1 rounded-xl p-1">
        <button
          type="button"
          onClick={() => setMode("password")}
          aria-pressed={isPasswordMode}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
            isPasswordMode
              ? "text-foreground bg-white shadow-sm"
              : "text-muted hover:text-foreground"
          }`}
        >
          Email &amp; password
        </button>
        <button
          type="button"
          onClick={() => setMode("code")}
          aria-pressed={!isPasswordMode}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
            !isPasswordMode
              ? "text-foreground bg-white shadow-sm"
              : "text-muted hover:text-foreground"
          }`}
        >
          Recovery code
        </button>
      </div>

      {state.message && (
        <p
          className="bg-danger/10 text-danger mb-4 rounded-xl px-4 py-2.5 text-sm font-medium"
          role="alert"
        >
          {state.message}
        </p>
      )}

      {isPasswordMode ? (
        <form action={passwordAction} className="space-y-4" noValidate>
          <input type="hidden" name="next" value={next ?? ""} />

          <div>
            <label
              htmlFor="login-email"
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
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={!!error("email")}
                aria-describedby={
                  error("email") ? "login-email-error" : undefined
                }
                className={inputClass}
              />
            </div>
            {error("email") && (
              <p
                id="login-email-error"
                className="text-danger mt-1.5 text-xs font-medium"
                role="alert"
              >
                {error("email")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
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
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Your password"
                aria-invalid={!!error("password")}
                aria-describedby={
                  error("password") ? "login-password-error" : undefined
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
            {error("password") && (
              <p
                id="login-password-error"
                className="text-danger mt-1.5 text-xs font-medium"
                role="alert"
              >
                {error("password")}
              </p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isPending={passwordPending}
            className="mt-2"
          >
            Log in
          </Button>
        </form>
      ) : (
        <form action={codeAction} className="space-y-4" noValidate>
          <input type="hidden" name="next" value={next ?? ""} />

          <div>
            <label
              htmlFor="login-code"
              className="text-foreground mb-1.5 block text-sm font-medium"
            >
              One-time recovery code
            </label>
            <div className="relative">
              <KeyRound
                className="text-muted pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="login-code"
                name="code"
                type="text"
                autoComplete="one-time-code"
                placeholder="ABCD-EFGH-IJKL"
                autoCapitalize="characters"
                spellCheck={false}
                aria-invalid={!!error("code")}
                aria-describedby={
                  error("code") ? "login-code-error" : undefined
                }
                className="border-border text-foreground placeholder:text-muted/70 focus:border-accent focus:ring-accent/20 w-full rounded-xl border bg-white py-2.5 pr-3.5 pl-10 font-mono text-sm tracking-widest uppercase transition-all outline-none placeholder:tracking-normal placeholder:normal-case focus:ring-2"
              />
            </div>
            {error("code") && (
              <p
                id="login-code-error"
                className="text-danger mt-1.5 text-xs font-medium"
                role="alert"
              >
                {error("code")}
              </p>
            )}
          </div>

          <p className="bg-foreground/5 text-muted rounded-xl px-4 py-3 text-xs leading-relaxed">
            Found in the <span className="font-semibold">codes.txt</span> you
            downloaded when you signed up. Each code works only once.
          </p>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isPending={codePending}
            className="mt-2"
          >
            Recover account
          </Button>
        </form>
      )}

      <div className="mt-5 flex items-center justify-between text-sm">
        {isPasswordMode ? (
          <button
            type="button"
            onClick={() => setMode("code")}
            className="text-accent hover:text-accent/80 font-medium transition-colors"
          >
            Can&apos;t use your password? Use a recovery code
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setMode("password")}
            className="text-accent hover:text-accent/80 font-medium transition-colors"
          >
            Back to email &amp; password
          </button>
        )}
      </div>

      <p className="text-muted mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="text-accent hover:text-accent/80 font-semibold transition-colors"
        >
          Sign up free
        </Link>
      </p>
    </div>
  );
}
