import Link from "next/link";

type Stat = {
  label: string;
  value: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
};

const STATS: Stat[] = [
  {
    label: "Avg. Response Time",
    value: "< 60 Min",
    icon: (props) => (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 100-20 10 10 0 000 20z" />
      </svg>
    ),
  },
  {
    label: "Vetted Emergency Pros",
    value: "2,400+",
    icon: (props) => (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    label: "Active Service Areas",
    value: "150+",
    icon: (props) => (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    label: "Customer Satisfaction",
    value: "97%",
    icon: (props) => (
      <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
];

const EMERGENCY_CHIPS = ["Plumbing", "Electrical", "Locksmith", "HVAC Repair"];

export default function EmergencyServices() {
  return (
    <section className="relative overflow-hidden bg-accent py-16 sm:py-20 lg:py-28 text-white">
      {/* Background Decorative Layers */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.2),transparent_60%)]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      {/* Subtle Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h32v32H0z' fill='none'/%3E%3Cpath d='M32 0h-1v31H0v1h32V0z' fill='%23ffffff'/%3E%3C/svg%3E")`
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">

          {/* Left Column: Primary Copy & Actions */}
          <div className="text-center lg:col-span-7 lg:text-left">

            {/* Live Indicator Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-xs backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>24/7 Dispatch Ready</span>
            </div>

            {/* Headline */}
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Urgent Home Emergency? <br className="hidden sm:inline" />
              <span className="text-white/90">We’re On The Way.</span>
            </h2>

            {/* Sub-headline */}
            <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg sm:leading-relaxed">
              Burst pipes, sudden power failures, or lockouts—our vetted emergency specialists are dispatched immediately to resolve your issue within 60 minutes.
            </p>

            {/* Emergency Service Chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="text-xs font-medium text-white/70">Urgent Dispatch:</span>
              {EMERGENCY_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 border border-white/10 backdrop-blur-xs"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:justify-center lg:justify-start">
              {/* Direct Phone Line */}
              <a
                href="/search?emergency=1"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-white px-8 py-4 text-base font-bold text-accent shadow-xl transition-all duration-200 hover:bg-white/95 hover:shadow-2xl active:scale-[0.98]"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform group-hover:rotate-12">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <span>Find Emergency Pros</span>
              </a>

              {/* Online Dispatch Form */}
              <Link
                href="/search?emergency=1"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 hover:border-white/40 active:scale-[0.98]"
              >
                <span>Request Online</span>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column: Glassmorphism Stats Cards */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-5 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/15 hover:-translate-y-1"
                >
                  {/* Subtle top glow line */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                  <div className="flex items-center justify-between">
                    <span className="block text-2xl font-black tracking-tight text-white sm:text-3xl">
                      {s.value}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/90 group-hover:bg-white/20 transition-colors">
                      <s.icon className="h-5 w-5" />
                    </div>
                  </div>

                  <span className="mt-4 block text-xs font-semibold tracking-wide text-white/80 sm:text-sm">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
