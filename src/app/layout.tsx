import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import { getAllCategories } from "./actions/categories";
import { getSessionUser } from "@/lib/auth/session";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Servify — Find Trusted Local Service Professionals",
  description:
    "Connect with top-rated plumbers, electricians, cleaners, and more in your area. Book trusted local services with ease.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [categories, user] = await Promise.all([
    getAllCategories({ limit: 8 }),
    getSessionUser(),
  ]);

  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased">
        <a
          href="#main"
          className="focus:bg-accent sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar categories={categories} user={user} />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
