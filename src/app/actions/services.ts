import "server-only";

import { db } from "@/server/db";

export const getAllServices = async () => {
  return db.service.findMany({
    orderBy: { name: "asc" },
  });
};
