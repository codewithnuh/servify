import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedDir = join(__dirname, "..", "seed");

const prisma = new PrismaClient();

type JsonRecord = Record<string, any>;

function loadJson<T extends JsonRecord>(file: string): T[] {
  const path = join(seedDir, file);

  if (!existsSync(path)) {
    console.warn(`⚠ ${file} not found, skipping`);
    return [];
  }

  try {
    return JSON.parse(readFileSync(path, "utf8")) as T[];
  } catch (error) {
    throw new Error(`Failed to parse ${file}: ${String(error)}`);
  }
}

async function cleanupDatabase() {
  console.log("Cleaning database...");

  // Delete children before parents because of foreign-key constraints.
  await prisma.$transaction(
    [
      prisma.booking.deleteMany(),
      prisma.favorite.deleteMany(),
      prisma.galleryImage.deleteMany(),
      prisma.review.deleteMany(),
      prisma.workingHour.deleteMany(),
      prisma.providerService.deleteMany(),
      prisma.provider.deleteMany(),
      prisma.user.deleteMany(),
      prisma.service.deleteMany(),
      prisma.area.deleteMany(),
      prisma.city.deleteMany(),
      prisma.category.deleteMany(),
    ],
    {
      timeout: 120_000,
    }
  );

  console.log("✓ Database cleaned\n");
}

async function seedCategories() {
  const categories = loadJson("categories.json");

  if (!categories.length) return;

  await prisma.category.createMany({
    data: categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      icon: cat.icon ?? null,
    })),
  });

  console.log(`✓ ${categories.length} categories`);
}

async function seedCities() {
  const cities = loadJson("cities.json");

  if (!cities.length) return;

  await prisma.city.createMany({
    data: cities.map((city) => ({
      id: city.id,
      name: city.name,
      slug: city.slug,
      province: city.province,
      latitude: city.latitude,
      longitude: city.longitude,
    })),
  });

  console.log(`✓ ${cities.length} cities`);
}

async function seedAreas() {
  const areas = loadJson("areas.json");

  if (!areas.length) return;

  await prisma.area.createMany({
    data: areas.map((area) => ({
      id: area.id,
      cityId: area.cityId,
      name: area.name,
      slug: area.slug,
      latitude: area.latitude,
      longitude: area.longitude,
      radiusKm: area.radiusKm ?? null,
      premium: area.premium ?? false,
      roads: area.roads ?? [],
    })),
  });

  console.log(`✓ ${areas.length} areas`);
}

async function seedServices() {
  const services = loadJson("services.json");

  if (!services.length) return;

  await prisma.service.createMany({
    data: services.map((service) => ({
      id: service.id,
      name: service.name,
      categoryId: service.categoryId,
    })),
  });

  console.log(`✓ ${services.length} services`);
}

async function seedUsers() {
  const users = loadJson("users.json");

  if (!users.length) return;

  await prisma.user.createMany({
    data: users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone ?? null,
      avatarUrl: user.avatarUrl ?? null,
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
    })),
  });

  console.log(`✓ ${users.length} users`);
}

async function seedProviders() {
  const providers = loadJson("providers.json");

  if (!providers.length) return;

  await prisma.provider.createMany({
    data: providers.map((p) => ({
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
    })),
  });

  console.log(`✓ ${providers.length} providers`);
}

async function seedProviderServices() {
  const providerServices = loadJson("provider-services.json");

  if (!providerServices.length) return;

  await prisma.providerService.createMany({
    data: providerServices.map((ps) => ({
      providerId: ps.providerId,
      serviceId: ps.serviceId,
    })),
  });

  console.log(`✓ ${providerServices.length} provider-services`);
}

async function seedWorkingHours() {
  const workingHours = loadJson("working-hours.json");

  if (!workingHours.length) return;

  await prisma.workingHour.createMany({
    data: workingHours.map((wh) => ({
      id: wh.id,
      providerId: wh.providerId,
      dayOfWeek: wh.dayOfWeek,
      openTime: wh.openTime,
      closeTime: wh.closeTime,
      isAvailable: wh.isAvailable,
    })),
  });

  console.log(`✓ ${workingHours.length} working-hours`);
}

async function seedReviews() {
  const reviews = loadJson("reviews.json");

  if (!reviews.length) return;

  await prisma.review.createMany({
    data: reviews.map((r) => ({
      id: r.id,
      providerId: r.providerId,
      userId: r.userId ?? null,
      userName: r.userName ?? null,
      rating: r.rating,
      comment: r.comment ?? null,
      createdAt: new Date(r.createdAt),
    })),
  });

  console.log(`✓ ${reviews.length} reviews`);
}

async function seedGalleryImages() {
  const galleryImages = loadJson("gallery-images.json");

  if (!galleryImages.length) return;

  await prisma.galleryImage.createMany({
    data: galleryImages.map((gi) => ({
      id: gi.id,
      providerId: gi.providerId,
      url: gi.url,
      isPrimary: gi.isPrimary,
      createdAt: new Date(gi.createdAt),
    })),
  });

  console.log(`✓ ${galleryImages.length} gallery-images`);
}

async function seedFavorites() {
  const favorites = loadJson("favorites.json");

  if (!favorites.length) return;

  await prisma.favorite.createMany({
    data: favorites.map((fav) => ({
      userId: fav.userId,
      providerId: fav.providerId,
      createdAt: new Date(fav.createdAt),
    })),
  });

  console.log(`✓ ${favorites.length} favorites`);
}

async function seedBookings() {
  const bookings = loadJson("bookings.json");

  if (!bookings.length) return;

  await prisma.booking.createMany({
    data: bookings.map((b) => ({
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
    })),
  });

  console.log(`✓ ${bookings.length} bookings`);
}

async function main() {
  const start = Date.now();

  console.log("================================");
  console.log("       DATABASE SEED");
  console.log("================================\n");

  // Safety guard: never run this destructive seed in production.
  if (process.env.NODE_ENV === "production") {
    throw new Error("❌ Refusing to seed production database.");
  }

  // Completely clear existing seed data.
  await cleanupDatabase();

  console.log("Seeding...\n");

  // Parent tables first.
  await seedCategories();
  await seedCities();

  // Tables depending on parents.
  await seedAreas();
  await seedServices();
  await seedUsers();
  await seedProviders();

  // Provider-dependent tables.
  await seedProviderServices();
  await seedWorkingHours();
  await seedReviews();
  await seedGalleryImages();
  await seedFavorites();
  await seedBookings();

  const elapsed = ((Date.now() - start) / 1000).toFixed(2);

  console.log("\n================================");
  console.log(`✓ Seed completed in ${elapsed}s`);
  console.log("================================");
}

main()
  .catch((error) => {
    console.error("\n✗ Seed failed:");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
