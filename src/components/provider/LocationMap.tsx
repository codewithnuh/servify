interface LocationMapProps {
  address: string;
  lat: number;
  lng: number;
}

export default function LocationMap({ address }: LocationMapProps) {
  return (
    <section className="scroll-mt-24" id="location">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">Location</h2>
        <p className="mt-1 text-sm text-muted">{address}</p>

        <div className="mt-4 overflow-hidden rounded-xl">
          {/* Static map placeholder using a gradient */}
          <div className="relative h-48 w-full bg-gradient-to-br from-accent/10 to-blue-100 sm:h-56">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent shadow-lg">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <p className="mt-2 text-xs text-muted">{address}</p>
              </div>
            </div>
            {/* Decorative grid lines to simulate map */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
