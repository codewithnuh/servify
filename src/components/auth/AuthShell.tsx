import Link from "next/link";

interface AuthShellProps {
  children: React.ReactNode;
  /** Short headline on the brand panel, e.g. "Book trusted local pros." */
  tagline: string;
}

const stats = [
  { value: "150+", label: "Verified professionals" },
  { value: "12", label: "Service categories" },
  { value: "9+", label: "Cities across Pakistan" },
];

export default function AuthShell({ children, tagline }: AuthShellProps) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Brand panel */}
      <div className="bg-foreground relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "linear-gradient(135deg, oklch(33% 0.16 255) 0%, oklch(48% 0.19 253) 55%, oklch(60% 0.18 220) 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative">
          <Link href="/" className="flex w-fit items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Servify
            </span>
          </Link>
        </div>

        <div className="relative space-y-8">
          <h2 className="text-4xl leading-tight font-bold tracking-tight text-white">
            {tagline}
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/80">
            Compare trusted local professionals, request bookings in minutes,
            and manage everything from one account.
          </p>

          <div className="flex gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="mt-0.5 text-sm text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-white/60">
          Made for Pakistan — Lahore, Karachi, Islamabad &amp; beyond.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
