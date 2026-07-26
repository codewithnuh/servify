export default function EmergencyServices() {
  return (
    <section className="relative overflow-hidden bg-accent py-16 sm:py-20 lg:py-24">
      {/* Decorative pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <div className="max-w-xl text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white">
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-red-400" />
              24/7 Emergency Support
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Need help right now?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Burst pipe? Power outage? Locked out? Our emergency pros are on
              standby 24/7 to handle your urgent needs — usually on-site within
              60 minutes.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-accent shadow-sm transition-all hover:bg-white/90 hover:shadow-md"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                Call (555) 123-4567
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Request Emergency Pro
              </a>
            </div>
          </div>

          {/* Emergency stats */}
          <div className="grid grid-cols-2 gap-4 lg:shrink-0">
            {[
              { label: "Avg. Response", value: "< 60 min" },
              { label: "Emergency Pros", value: "2,400+" },
              { label: "Service Areas", value: "150+" },
              { label: "Satisfaction", value: "97%" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/15 bg-white/10 px-6 py-5 text-center backdrop-blur-sm"
              >
                <span className="block text-2xl font-bold text-white">
                  {s.value}
                </span>
                <span className="mt-1 block text-xs text-white/70">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
