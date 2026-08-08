import "server-only";
import { db } from "@/server/db";
type CategoriesParams = {
  limit?: number;
};
export const getAllCategories = async ({ limit = 6 }: CategoriesParams) => {
  const categories = await db.category.findMany({
    take: limit,
    orderBy: {
      name: "asc",
    },
  });
  return categories;
};
