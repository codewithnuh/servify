import type { PricingType } from "@prisma/client";

/** Format a PKR price: 2200 -> "Rs. 2,200" */
export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString("en-PK")}`;
}

/** Human label for a pricing type. */
export function pricingTypeLabel(type: PricingType): string {
  switch (type) {
    case "flat":
      return "Fixed price";
    case "hourly":
      return "Per hour";
    case "estimate":
      return "Free quote";
  }
}

/** Compact relative date like "3 months ago". */
export function timeAgo(date: Date | string): string {
  const then = new Date(date).getTime();
  const seconds = Math.floor((Date.now() - then) / 1000);

  const units: [number, string][] = [
    [60 * 60 * 24 * 365, "year"],
    [60 * 60 * 24 * 30, "month"],
    [60 * 60 * 24 * 7, "week"],
    [60 * 60 * 24, "day"],
    [60 * 60, "hour"],
    [60, "minute"],
  ];

  for (const [unitSeconds, label] of units) {
    const value = Math.floor(seconds / unitSeconds);
    if (value >= 1) {
      return `${value} ${label}${value === 1 ? "" : "s"} ago`;
    }
  }
  return "just now";
}

/** "2026-07-18" -> "18 Jul 2026" */
export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
