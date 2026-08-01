import { db } from "@/server/db"

export const getAllCities = async () => {
  return db.city.findMany({
    orderBy: {
      name: "asc",
    },
  });
};
