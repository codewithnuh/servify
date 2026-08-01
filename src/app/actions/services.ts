import { db } from "@/server/db";

export const getAllServices = async () => {
  return await db.service.findMany({
    orderBy: {
    name:'asc'
  }}) ;
}
