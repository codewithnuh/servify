import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "Home Cleaning", href: "/categories/cleaner" },
    { label: "Plumbing", href: "/categories/plumber" },
    { label: "Electrical", href: "/categories/electrician" },
    { label: "Painting", href: "/categories/painter" },
    { label: "AC & HVAC", href: "/categories/ac-technician" },
    { label: "Pest Control", href: "/categories/pest-control" },
    { label: "Carpentry", href: "/categories/carpenter" },
    { label: "Auto Repair", href: "/categories/mechanic" },
  ],
  Browse: [
    { label: "Find Pros", href: "/search" },
    { label: "All Categories", href: "/categories" },
    { label: "Emergency Services", href: "/search?emergency=1" },
    { label: "Top Rated Pros", href: "/search?sort=rating" },
  ],
  Account: [
    { label: "Log In", href: "/login" },
    { label: "Sign Up", href: "/signup" },
    { label: "My Account", href: "/account" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-border/60 bg-foreground/[0.03] border-t">
      {/* Newsletter */}
      <div className="border-border/50 border-b">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <span className="text-foreground text-sm font-semibold">
              Stay in the loop
            </span>
            <p className="text-muted text-xs">
              Get tips, offers, and new service alerts.
            </p>
          </div>
          <div className="flex w-full max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="border-border text-foreground placeholder:text-muted focus:border-accent focus:ring-accent/20 flex-1 rounded-xl border bg-white px-4 py-2.5 text-sm transition-all outline-none focus:ring-2"
            />
            <button className="bg-accent hover:bg-accent/90 shrink-0 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-accent flex h-8 w-8 items-center justify-center rounded-lg">
                <svg
                  className="h-5 w-5 text-white"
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
              <span className="text-foreground text-xl font-bold tracking-tight">
                Servify
              </span>
            </Link>
            <p className="text-muted mt-4 max-w-xs text-sm leading-relaxed">
              Connecting you with trusted local service professionals. Quality,
              transparency, and convenience — every time.
            </p>
            {/* Social */}
            <div className="mt-6 flex gap-3">
              {[
                {
                  label: "Twitter",
                  path: "M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84",
                },
                {
                  label: "LinkedIn",
                  path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
                },
                {
                  label: "Instagram",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="border-border/60 text-muted hover:border-accent/30 hover:text-accent flex h-9 w-9 items-center justify-center rounded-lg border transition-colors"
                  aria-label={social.label}
                >
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <span className="text-foreground text-xs font-semibold tracking-widest uppercase">
                {title}
              </span>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted hover:text-accent text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-border/50 border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 lg:px-8">
          <span className="text-muted text-xs">
            &copy; {new Date().getFullYear()} Servify. All rights reserved.
          </span>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-muted hover:text-accent text-xs transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-muted hover:text-accent text-xs transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-muted hover:text-accent text-xs transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
