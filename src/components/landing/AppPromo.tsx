export default function AppPromo() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-accent/90 to-blue-600">

          {/* Decorative Background Blur Circles */}
          <div className="pointer-events-none absolute -bottom-20 -end-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
          <div className="pointer-events-none absolute -start-20 -top-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />

          <div className="relative flex flex-col items-center gap-8 px-6 py-12 sm:px-12 lg:flex-row lg:py-16">

            {/* Promo Content */}
            <div className="flex-1 text-center lg:text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-white/85">
                Mobile App
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Book services on the go
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
                Download the Servify app and book top-rated professionals from
                anywhere. Track your service in real-time, message your pro, and
                pay securely — all from your phone.
              </p>

              {/* App Store Download Badges */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href="https://apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Servify on the Apple App Store"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-foreground shadow-xs transition-[background-color,transform,box-shadow] duration-150 hover:bg-white/95 hover:shadow-lg active:scale-[0.98]"
                >
                  <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <div className="text-left">
                    <span className="block text-xs text-muted">
                      Download on the
                    </span>
                    <span className="block text-sm font-semibold leading-tight">
                      App Store
                    </span>
                  </div>
                </a>

                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Servify on Google Play Store"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-foreground shadow-xs transition-[background-color,transform,box-shadow] duration-150 hover:bg-white/95 hover:shadow-lg active:scale-[0.98]"
                >
                  <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                  <div className="text-left">
                    <span className="block text-xs text-muted">
                      Get it on
                    </span>
                    <span className="block text-sm font-semibold leading-tight">
                      Google Play
                    </span>
                  </div>
                </a>
              </div>

              {/* QR Code Prompt */}
              <div className="mt-6 flex items-center justify-center gap-2.5 text-xs font-medium text-white/80 lg:justify-start">
                <svg
                  className="h-6 w-6 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18.75 13.5h1.5a.75.75 0 01.75.75v1.5m-9.75 0v1.5a.75.75 0 01-.75.75h-1.5m6-6h1.5a.75.75 0 01.75.75v1.5m-6 0h1.5a.75.75 0 01.75.75v1.5"
                  />
                </svg>
                <span>Scan to download directly on mobile</span>
              </div>
            </div>

            {/* Visual Phone Mockup */}
            <div className="hidden shrink-0 lg:block" aria-hidden="true">
              <div className="relative mx-auto h-[400px] w-[220px] rounded-[2rem] border-4 border-white/30 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                <div className="flex h-full w-full flex-col overflow-hidden rounded-[1.3rem] bg-white">
                  {/* Mockup Header */}
                  <div className="flex items-center gap-2 bg-accent px-4 py-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-white/20">
                      <svg
                        className="h-3.5 w-3.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold text-white">
                      Servify
                    </span>
                  </div>

                  {/* Mockup Wireframe Skeleton */}
                  <div className="flex-1 space-y-3 p-4">
                    <div className="h-4 w-3/4 rounded bg-zinc-200" />
                    <div className="h-4 w-1/2 rounded bg-zinc-200" />
                    <div className="h-24 w-full rounded-xl bg-accent/10" />
                    <div className="flex gap-2">
                      <div className="h-12 flex-1 rounded-lg bg-zinc-100" />
                      <div className="h-12 flex-1 rounded-lg bg-zinc-100" />
                    </div>
                    <div className="h-16 w-full rounded-lg bg-accent" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
