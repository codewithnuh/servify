import "server-only";

import { db } from "@/server/db";

export const getAllCities = async () => {
  return db.city.findMany({
    orderBy: { name: "asc" },
  });
};

export type CityWithAreas = {
  id: string;
  name: string;
  slug: string;
  province: string;
  areas: { id: string; name: string; slug: string; premium: boolean }[];
};

export const getCitiesWithAreas = async (): Promise<CityWithAreas[]> => {
  return db.city.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      province: true,
      areas: {
        select: { id: true, name: true, slug: true, premium: true },
        orderBy: { name: "asc" },
      },
    },
  });
};
