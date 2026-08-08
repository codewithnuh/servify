"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import type { Category } from "@prisma/client";
import { logoutAction } from "@/app/actions/auth";

type NavBarProps = {
  categories: Category[];
  user: { id: string; name: string; email: string } | null;
};

export default function Navbar({ categories, user }: NavBarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const isFindPros = pathname.startsWith("/search");
  const isCategories = pathname.startsWith("/categories");

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServiceOpen(false);
        setUserOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const initial = user?.name.trim().charAt(0).toUpperCase() ?? "?";

  return (
    <header className="border-border/80 bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <div className="bg-accent flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-xs">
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
          <span className="text-foreground text-xl font-bold tracking-tight">
            Servify
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* Services Dropdown */}
          <div className="relative">
            <button
              onClick={() => setServiceOpen((v) => !v)}
              onBlur={() => setTimeout(() => setServiceOpen(false), 150)}
              className="text-muted hover:text-foreground flex items-center gap-1.5 bg-transparent p-0 text-sm font-medium transition-colors"
              aria-expanded={serviceOpen}
              aria-haspopup="menu"
            >
              Services
              <svg
                className={`h-3.5 w-3.5 transition-transform ${serviceOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>
            {serviceOpen && (
              <div className="border-border absolute top-full left-0 z-50 mt-2 w-56 rounded-xl border bg-white p-1.5 shadow-xl">
                {categories.slice(0, 8).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    onClick={() => setServiceOpen(false)}
                    className="text-muted hover:bg-accent/10 hover:text-foreground flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
                <div className="border-border/60 mt-1 border-t pt-1.5">
                  <Link
                    href="/categories"
                    onClick={() => setServiceOpen(false)}
                    className="text-accent hover:bg-accent/10 flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                  >
                    View all categories
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/search"
            className={`hover:text-foreground text-sm font-medium transition-colors ${
              isFindPros ? "text-accent" : "text-muted"
            }`}
          >
            Find Pros
          </Link>
          <Link
            href="/categories"
            className={`hover:text-foreground text-sm font-medium transition-colors ${
              isCategories ? "text-accent" : "text-muted"
            }`}
          >
            Categories
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserOpen((v) => !v)}
                onBlur={() => setTimeout(() => setUserOpen(false), 150)}
                className="border-border text-foreground hover:border-accent/40 flex items-center gap-2 rounded-full border bg-white py-1 pr-3 pl-1 text-sm font-semibold transition-all hover:shadow-sm"
                aria-expanded={userOpen}
                aria-haspopup="menu"
              >
                <span className="bg-accent flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white">
                  {initial}
                </span>
                <span className="max-w-[8rem] truncate">{user.name}</span>
                <svg
                  className={`text-muted h-3.5 w-3.5 transition-transform ${userOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
              {userOpen && (
                <div className="border-border absolute top-full right-0 z-50 mt-2 w-56 rounded-xl border bg-white p-1.5 shadow-xl">
                  <div className="border-border/60 border-b px-3 py-2.5">
                    <p className="text-foreground truncate text-sm font-semibold">
                      {user.name}
                    </p>
                    <p className="text-muted truncate text-xs">{user.email}</p>
                  </div>
                  <Link
                    href="/account"
                    onClick={() => setUserOpen(false)}
                    className="text-muted hover:bg-accent/10 hover:text-foreground flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors"
                  >
                    My account
                  </Link>
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      className="text-danger hover:bg-danger/10 flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors"
                    >
                      Log out
                    </button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-foreground hover:bg-accent/10 flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-border bg-background border-t px-4 pt-4 pb-6 shadow-lg md:hidden">
          <nav className="flex flex-col gap-2">
            <span className="text-muted mb-1 block text-xs font-semibold tracking-wider uppercase">
              Services
            </span>
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="text-foreground hover:bg-accent/10 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/categories"
              className="text-accent hover:bg-accent/10 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              View all categories
            </Link>

            <hr className="border-border/60 my-2" />

            <Link
              href="/search"
              className="text-foreground hover:bg-accent/10 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Find Pros
            </Link>
            {user && (
              <Link
                href="/account"
                className="text-foreground hover:bg-accent/10 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                My account
              </Link>
            )}
          </nav>

          <div className="mt-6 flex flex-col gap-2.5">
            {user ? (
              <form action={logoutAction}>
                <Button
                  type="submit"
                  variant="ghost"
                  fullWidth
                  className="text-danger"
                >
                  Log out ({user.name})
                </Button>
              </form>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="ghost" fullWidth>
                    Log In
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" fullWidth>
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
