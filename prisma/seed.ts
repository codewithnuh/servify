import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedDir = join(__dirname, "..", "seed");
const prisma = new PrismaClient();

function loadJson<T>(file: string): T[] {
  const path = join(seedDir, file);
  if (!existsSync(path)) {
    console.warn(`  ⚠ ${file} not found, skipping`);
    return [];
  }
  return JSON.parse(readFileSync(path, "utf-8"));
}

async function main() {
  console.log("Seeding database...\n");

  // Clear existing tables in reverse dependency order
  // console.log("Cleaning up old data...");
  // await prisma.booking.deleteMany();
  // await prisma.favorite.deleteMany();
  // await prisma.galleryImage.deleteMany();
  // await prisma.review.deleteMany();
  // await prisma.workingHour.deleteMany();
  // await prisma.providerService.deleteMany();
  // await prisma.provider.deleteMany();
  // await prisma.user.deleteMany();
  // await prisma.service.deleteMany();
  // await prisma.area.deleteMany();
  // await prisma.city.deleteMany();
  // await prisma.category.deleteMany();
  // console.log("✓ Database cleared\n");
  // 1. Categories
  const categories = loadJson<any>("categories.json");
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: {},
      create: {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon ?? null,
      },
    });
  }
  console.log(`  ✓ ${categories.length} categories`);

  // 2. Cities
  const cities = loadJson<any>("cities.json");
  for (const city of cities) {
    await prisma.city.upsert({
      where: { id: city.id },
      update: {},
      create: {
        id: city.id,
        name: city.name,
        slug: city.slug,
        province: city.province,
        latitude: city.latitude,
        longitude: city.longitude,
      },
    });
  }
  console.log(`  ✓ ${cities.length} cities`);

  // 3. Areas
  const areas = loadJson<any>("areas.json");
  for (const area of areas) {
    await prisma.area.upsert({
      where: { id: area.id },
      update: {},
      create: {
        id: area.id,
        cityId: area.cityId,
        name: area.name,
        slug: area.slug,
        latitude: area.latitude,
        longitude: area.longitude,
        radiusKm: area.radiusKm ?? null,
        premium: area.premium ?? false,
        roads: area.roads ?? [],
      },
    });
  }
  console.log(`  ✓ ${areas.length} areas`);

  // 4. Services
  const services = loadJson<any>("services.json");
  for (const svc of services) {
    await prisma.service.upsert({
      where: { id: svc.id },
      update: {},
      create: {
        id: svc.id,
        name: svc.name,
        categoryId: svc.categoryId,
      },
    });
  }
  console.log(`  ✓ ${services.length} services`);

  // 5. Users
  const users = loadJson<any>("users.json");
  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {},
      create: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone ?? null,
        avatarUrl: user.avatarUrl ?? null,
        createdAt: new Date(user.createdAt),
        updatedAt: new Date(user.updatedAt),
      },
    });
  }
  console.log(`  ✓ ${users.length} users`);

  // 6. Providers
  const providers = loadJson<any>("providers.json");
  for (const p of providers) {
    await prisma.provider.upsert({
      where: { id: p.id },
      update: {},
      create: {
        id: p.id,
        businessName: p.businessName,
        slug: p.slug,
        categoryId: p.categoryId,
        areaId: p.areaId,
        latitude: p.latitude,
        longitude: p.longitude,
        description: p.description,
        yearsExperience: p.yearsExperience,
        verified: p.verified,
        featured: p.featured,
        price: p.price,
        pricingType: p.pricingType,
        rating: p.rating,
        reviewCount: p.reviewCount,
        completedJobs: p.completedJobs,
        responseTime: p.responseTime,
        responseRate: p.responseRate,
        phone: p.phone,
        whatsapp: p.whatsapp,
        address: p.address,
        image: p.image,
        emergencyService: p.emergencyService,
        joinedAt: new Date(p.joinedAt),
        lastActiveAt: new Date(p.lastActiveAt),
        languages: p.languages,
        acceptsOnlinePayments: p.acceptsOnlinePayments,
        warranty: p.warranty,
      },
    });
  }
  console.log(`  ✓ ${providers.length} providers`);

  // 7. ProviderServices (join table)
  const providerServices = loadJson<any>("provider-services.json");
  for (const ps of providerServices) {
    await prisma.providerService.upsert({
      where: {
        providerId_serviceId: {
          providerId: ps.providerId,
          serviceId: ps.serviceId,
        },
      },
      update: {},
      create: {
        providerId: ps.providerId,
        serviceId: ps.serviceId,
      },
    });
  }
  console.log(`  ✓ ${providerServices.length} provider-services`);

  // 8. WorkingHours
  const workingHours = loadJson<any>("working-hours.json");
  for (const wh of workingHours) {
    await prisma.workingHour.upsert({
      where: { id: wh.id },
      update: {},
      create: {
        id: wh.id,
        providerId: wh.providerId,
        dayOfWeek: wh.dayOfWeek,
        openTime: wh.openTime,
        closeTime: wh.closeTime,
        isAvailable: wh.isAvailable,
      },
    });
  }
  console.log(`  ✓ ${workingHours.length} working-hours`);

  // 9. Reviews
  const reviews = loadJson<any>("reviews.json");
  for (const r of reviews) {
    await prisma.review.upsert({
      where: { id: r.id },
      update: {},
      create: {
        id: r.id,
        providerId: r.providerId,
        userId: r.userId ?? null,
        userName: r.userName ?? null,
        rating: r.rating,
        comment: r.comment ?? null,
        createdAt: new Date(r.createdAt),
      },
    });
  }
  console.log(`  ✓ ${reviews.length} reviews`);

  // 10. GalleryImages
  const galleryImages = loadJson<any>("gallery-images.json");
  for (const gi of galleryImages) {
    await prisma.galleryImage.upsert({
      where: { id: gi.id },
      update: {},
      create: {
        id: gi.id,
        providerId: gi.providerId,
        url: gi.url,
        isPrimary: gi.isPrimary,
        createdAt: new Date(gi.createdAt),
      },
    });
  }
  console.log(`  ✓ ${galleryImages.length} gallery-images`);

  // 11. Favorites (compound key: userId + providerId)
  const favorites = loadJson<any>("favorites.json");
  for (const fav of favorites) {
    await prisma.favorite.upsert({
      where: {
        userId_providerId: { userId: fav.userId, providerId: fav.providerId },
      },
      update: {},
      create: {
        userId: fav.userId,
        providerId: fav.providerId,
        createdAt: new Date(fav.createdAt),
      },
    });
  }
  console.log(`  ✓ ${favorites.length} favorites`);

  // 12. Bookings
  const bookings = loadJson<any>("bookings.json");
  for (const b of bookings) {
    await prisma.booking.upsert({
      where: { id: b.id },
      update: {},
      create: {
        id: b.id,
        providerId: b.providerId,
        userId: b.userId ?? null,
        userName: b.userName,
        userPhone: b.userPhone ?? null,
        serviceName: b.serviceName ?? null,
        status: b.status,
        scheduledAt: new Date(b.scheduledAt),
        price: b.price,
        address: b.address,
        notes: b.notes ?? null,
        createdAt: new Date(b.createdAt),
        updatedAt: new Date(b.updatedAt),
      },
    });
  }
  console.log(`  ✓ ${bookings.length} bookings`);

  console.log("\n✓ Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
