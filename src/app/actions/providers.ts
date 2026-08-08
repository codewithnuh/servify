import { db } from '@/server/db';
import 'server-only';

export const getFeaturedProviders = async () => {
  const providers = await db.provider.findMany({
    where: {
      rating: {
        gt:4.3
      }
    },
    take:8,
    include: {
      category:true
    }
  })
  return providers;
}
