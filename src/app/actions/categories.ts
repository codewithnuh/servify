import "server-only";

import { cache } from "react";
import { db } from "@/server/db";

export type CategoryWithCounts = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  _count: { providers: number; services: number };
};

type CategoriesParams = {
  limit?: number;
  includeCounts?: boolean;
};

/** Plain categories for navigation (cheap, no relation counts). */
export const getAllCategories = async ({ limit = 100 }: CategoriesParams = {}) => {
  return db.category.findMany({
    take: limit,
    orderBy: { name: "asc" },
  });
};

/** Categories with provider/service counts — used on the categories index. */
export const getCategoriesWithCounts = async ({
  limit = 100,
}: CategoriesParams = {}): Promise<CategoryWithCounts[]> => {
  const categories = await db.category.findMany({
    take: limit,
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      icon: true,
      _count: { select: { providers: true, services: true } },
    },
  });
  return categories;
};

export type CategoryDetail = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  services: { id: string; name: string }[];
  _count: { providers: number; services: number };
};

/** Cached so generateMetadata and the page body share one query. */
export const getCategoryBySlug = cache(
  async (slug: string): Promise<CategoryDetail | null> => {
    return db.category.findUnique({
      where: { slug },
      select: {
        id: true,
        name: true,
        slug: true,
        icon: true,
        services: { select: { id: true, name: true }, orderBy: { name: "asc" } },
        _count: { select: { providers: true, services: true } },
      },
    });
  },
);
