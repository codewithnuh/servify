import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import { getAllCategories } from "./actions/categories";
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
  const categories = await getAllCategories({ limit: 8 });

  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar categories={categories} />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
