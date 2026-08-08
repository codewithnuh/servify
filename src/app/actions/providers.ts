import "server-only";

import { cache } from "react";
import { db } from "@/server/db";
import type { Prisma } from "@prisma/client";

/* ------------------------------------------------------------------ */
/* Shared include used across card-style provider queries              */
/* ------------------------------------------------------------------ */

const providerCardInclude = {
  category: { select: { id: true, name: true, slug: true, icon: true } },
  area: {
    select: {
      id: true,
      name: true,
      slug: true,
      city: { select: { id: true, name: true, slug: true } },
    },
  },
  services: {
    include: { service: { select: { id: true, name: true } } },
  },
} satisfies Prisma.ProviderInclude;

export type ProviderCard = Prisma.ProviderGetPayload<{
  include: typeof providerCardInclude;
}>;

/* ------------------------------------------------------------------ */
/* Search                                                              */
/* ------------------------------------------------------------------ */

export type ProviderSort =
  | "rating"
  | "reviews"
  | "price_asc"
  | "price_desc"
  | "experience"
  | "newest";

export interface SearchProvidersParams {
  q?: string;
  categorySlug?: string;
  citySlug?: string;
  areaSlug?: string;
  minRating?: number;
  verified?: boolean;
  featured?: boolean;
  emergency?: boolean;
  priceMin?: number;
  priceMax?: number;
  sort?: ProviderSort;
  page?: number;
  limit?: number;
}

export interface SearchProvidersResult {
  providers: ProviderCard[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const searchProviders = async ({
  q,
  categorySlug,
  citySlug,
  areaSlug,
  minRating,
  verified,
  featured,
  emergency,
  priceMin,
  priceMax,
  sort = "rating",
  page = 1,
  limit = 8,
}: SearchProvidersParams = {}): Promise<SearchProvidersResult> => {
  const where: Prisma.ProviderWhereInput = {};

  // Keyword search across name, description and linked service names
  if (q?.trim()) {
    const keyword = q.trim();
    where.OR = [
      { businessName: { contains: keyword, mode: "insensitive" } },
      { description: { contains: keyword, mode: "insensitive" } },
      { services: { some: { service: { name: { contains: keyword, mode: "insensitive" } } } } },
      { category: { name: { contains: keyword, mode: "insensitive" } } },
      { area: { name: { contains: keyword, mode: "insensitive" } } },
    ];
  }

  if (categorySlug) {
    where.category = { slug: categorySlug };
  }

  if (areaSlug) {
    where.area = { slug: areaSlug };
  } else if (citySlug) {
    where.area = { city: { slug: citySlug } };
  }

  if (minRating && minRating > 0) {
    where.rating = { gte: minRating };
  }

  if (verified) where.verified = true;
  if (featured) where.featured = true;
  if (emergency) where.emergencyService = true;

  const priceWhere: Prisma.IntFilter = {};
  if (priceMin !== undefined) priceWhere.gte = priceMin;
  if (priceMax !== undefined) priceWhere.lte = priceMax;
  if (priceWhere.gte !== undefined || priceWhere.lte !== undefined) {
    where.price = priceWhere;
  }

  const orderBy: Prisma.ProviderOrderByWithRelationInput[] = (() => {
    switch (sort) {
      case "reviews":
        return [{ reviewCount: "desc" }];
      case "price_asc":
        return [{ price: "asc" }];
      case "price_desc":
        return [{ price: "desc" }];
      case "experience":
        return [{ yearsExperience: "desc" }];
      case "newest":
        return [{ joinedAt: "desc" }];
      case "rating":
      default:
        return [{ rating: "desc" }, { reviewCount: "desc" }];
    }
  })();

  const safePage = Math.max(1, page);
  const safeLimit = Math.min(Math.max(1, limit), 24);

  const [providers, total] = await Promise.all([
    db.provider.findMany({
      where,
      include: providerCardInclude,
      orderBy,
      skip: (safePage - 1) * safeLimit,
      take: safeLimit,
    }),
    db.provider.count({ where }),
  ]);

  return {
    providers,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.max(1, Math.ceil(total / safeLimit)),
  };
};

/* ------------------------------------------------------------------ */
/* Landing helpers                                                     */
/* ------------------------------------------------------------------ */

export const getFeaturedProviders = async () => {
  return db.provider.findMany({
    where: { rating: { gt: 4.3 } },
    orderBy: [{ rating: "desc" }, { reviewCount: "desc" }],
    take: 8,
    include: providerCardInclude,
  });
};

/* ------------------------------------------------------------------ */
/* Provider detail page                                                */
/* ------------------------------------------------------------------ */

const providerDetailInclude = {
  category: true,
  area: { include: { city: true } },
  workingHours: true,
  galleryImages: { orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }] },
  services: {
    include: { service: true },
    orderBy: { service: { name: "asc" } },
  },
  reviews: {
    orderBy: { createdAt: "desc" },
    take: 8,
  },
} satisfies Prisma.ProviderInclude;

export type ProviderDetail = Prisma.ProviderGetPayload<{
  include: typeof providerDetailInclude;
}>;

/** Cached so generateMetadata and the page body share one query. */
export const getProviderBySlug = cache(async (slug: string) => {
  return db.provider.findUnique({
    where: { slug },
    include: providerDetailInclude,
  });
});

/** Same-category providers for the "related" rail, newest first. */
export const getRelatedProviders = async (
  provider: Pick<ProviderDetail, "id" | "categoryId">,
  take = 4,
) => {
  return db.provider.findMany({
    where: {
      categoryId: provider.categoryId,
      id: { not: provider.id },
    },
    orderBy: [{ rating: "desc" }, { reviewCount: "desc" }],
    take,
    include: providerCardInclude,
  });
};

/* ------------------------------------------------------------------ */
/* Category detail page                                                */
/* ------------------------------------------------------------------ */

export const getProvidersByCategory = async (slug: string, limit = 12) => {
  return db.provider.findMany({
    where: { category: { slug } },
    orderBy: [{ rating: "desc" }, { reviewCount: "desc" }],
    take: limit,
    include: providerCardInclude,
  });
};
