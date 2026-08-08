"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Download, ShieldAlert } from "lucide-react";

interface RecoveryCodesViewProps {
  codes: string[];
  /** Pre-formatted codes.txt file content (built server-side). */
  fileContent: string;
  /** Where the "I've saved my codes" CTA goes. */
  continueHref: string;
  /** Shown instead of the "save your codes" copy when regenerating. */
  regenerated?: boolean;
  title?: string;
}

export default function RecoveryCodesView({
  codes,
  fileContent,
  continueHref,
  regenerated = false,
  title,
}: RecoveryCodesViewProps) {
  const [downloaded, setDownloaded] = useState(false);

  const downloadCodes = () => {
    const blob = new Blob([fileContent], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "servify-recovery-codes.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div className="space-y-5">
      <div className="text-center">
        <div className="bg-accent/10 text-accent mx-auto flex h-12 w-12 items-center justify-center rounded-2xl">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-foreground mt-4 text-xl font-bold">
          {title ??
            (regenerated ? "New recovery codes" : "Save your recovery codes")}
        </h2>
        <p className="text-muted mt-1.5 text-sm leading-relaxed">
          {regenerated
            ? "Your old codes are now invalid. Download and store these new ones safely."
            : "These one-time codes let you back into your account if you ever can't use your password. Each code works only once — store them somewhere safe."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {codes.map((code) => (
          <div
            key={code}
            className="border-border text-foreground rounded-xl border bg-white px-3 py-2.5 text-center font-mono text-sm font-semibold tracking-widest"
          >
            {code}
          </div>
        ))}
      </div>

      <Button variant="primary" fullWidth onClick={downloadCodes}>
        <Download className="h-4 w-4" aria-hidden="true" />
        {downloaded ? "Downloaded — check your files" : "Download codes.txt"}
      </Button>

      <div
        className="flex items-start gap-2.5 rounded-xl bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800"
        role="note"
      >
        <svg
          className="mt-0.5 h-4 w-4 shrink-0"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
            clipRule="evenodd"
          />
        </svg>
        <span>
          This is the only time these codes are shown in full. If you lose this
          file, you can generate a fresh set anytime from your account page —
          but only while you can still log in.
        </span>
      </div>

      <Link
        href={continueHref}
        className="text-accent hover:text-accent/80 block text-center text-sm font-semibold transition-colors"
      >
        I&apos;ve saved my codes — continue
      </Link>
    </div>
  );
}
