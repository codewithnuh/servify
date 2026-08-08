/**
 * One-off seed: replace the broken local `/images/...` provider photos with
 * real, verified Unsplash CDN URLs.
 *
 * Every provider image is a SERVICE-MATCHED WORK SHOT from the provider's own
 * category (plumber -> plumbing work photo, painter -> painting photo, etc.),
 * and every portrait fallback is a MALE professional, matching the seed data
 * where all providers are male.
 *
 * Updates BOTH the database and the seed JSON files so a future `pnpm seed`
 * stays in sync with what the app shows today.
 *
 * Run with: pnpm tsx prisma/seed-images.ts
 */
import "dotenv/config";

import { randomUUID } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedDir = join(__dirname, "..", "seed");
const prisma = new PrismaClient();

const W = "https://images.unsplash.com/photo-";
const SQ = "?auto=format&fit=crop&w=600&h=600&q=80"; // square card/avatar
const LG = "?auto=format&fit=crop&w=1200&h=800&q=80"; // landscape gallery

/** Verified-good MALE professional portraits (HEAD-checked against the CDN). */
const MALE_PORTRAITS = [
  "1547425260-76bcadfb4f2c",
  "1521119989659-a83eee488004",
  "1506277886164-e25aa3f4ef7f",
  "1568602471122-7832951cc4c5",
  "1607990281513-2c110a25bd8c",
  "1552058544-f2b08422138a",
  "1552374196-c4e7ffc6e126",
  "1570295999919-56ceb5ecca61",
  "1500048993953-d23a436266cf",
  "1531427186611-ecfd6d936c79",
  "1564564321837-a57b7070ac4f",
  "1507003211169-0a1dd7228f2d",
  "1500648767791-00dcc994a43e",
  "1472099645785-5658abf4ff4e",
  "1506794778202-cad84cf45f1d",
  "1519085360753-af0119f7cbe7",
  "1633332755192-727a05c4013d",
  "1508214751196-bcfd4ca60f91",
  "1560250097-0b93528c311a",
];

/** Verified-good work shots, grouped by category slug (male tradespeople). */
const WORK: Record<string, string[]> = {
  "ac-technician": [
    "1581092918056-0c4c3acd3789",
    "1621905251189-08b45d6a269e",
    "1581091226825-a6a2a5aee158",
    "1581094794329-c8112a89af12",
    "1606813907291-d86efa9b94db",
    "1621905252507-b35492cc74b4",
  ],
  "appliance-repair": [
    "1558618666-fcd25c85cd64",
    "1581094794329-c8112a89af12",
    "1581092918056-0c4c3acd3789",
    "1606813907291-d86efa9b94db",
    "1620626011761-996317b8d101",
    "1581092160562-40aa08e78837",
    "1600585154340-be6161a56a0c",
  ],
  carpenter: [
    "1504148455328-c376907d081c",
    "1519710164239-da123dc03ef4",
    "1504307651254-35680f356dfd",
    "1541888946425-d81bb19240f5",
    "1616486338812-3dadae4b4ace",
    "1606813907291-d86efa9b94db",
    "1620626011761-996317b8d101",
    "1611284446314-60a58ac0deb9",
  ],
  "cctv-installer": [
    "1558002038-1055907df827",
    "1563013544-824ae1b704d3",
    "1516035069371-29a1b244cc32",
    "1502920917128-1aa500764cbd",
    "1526374965328-7f61d4dc18c5",
    "1503328427499-d92d1ac3d174",
    "1526510747491-58f928ec870f",
  ],
  cleaner: [
    "1527515637462-cff94eecc1ac",
    "1581578731548-c64695cc6952",
    "1584820927498-cfe5211fd8bf",
    "1600585154340-be6161a56a0c",
    "1583947215259-38e31be8751f",
    "1563453392212-326f5e854473",
    "1556910103-1c02745aae4d",
  ],
  electrician: [
    "1621905251189-08b45d6a269e",
    "1621905252507-b35492cc74b4",
    "1581091226825-a6a2a5aee158",
    "1581092160562-40aa08e78837",
    "1606813907291-d86efa9b94db",
    "1504148455328-c376907d081c",
    "1581092918056-0c4c3acd3789",
  ],
  handyman: [
    "1581092160562-40aa08e78837",
    "1621905251189-08b45d6a269e",
    "1606813907291-d86efa9b94db",
    "1620626011761-996317b8d101",
    "1581091226825-a6a2a5aee158",
    "1504148455328-c376907d081c",
  ],
  mechanic: [
    "1486262715619-67b85e0b08d3",
    "1504222490345-c075b6008014",
    "1530046339160-ce3e530c7d2f",
    "1449965408869-eaa3f722e40d",
    "1549317661-bd32c8ce0db2",
    "1520340356584-f9917d1eea6f",
    "1625047509168-a7026f36de04",
  ],
  painter: [
    "1562259949-e8e7689d7828",
    "1589939705384-5185137a7f0f",
    "1562259929-b4e1fd3aef09",
    "1504307651254-35680f356dfd",
    "1541888946425-d81bb19240f5",
    "1503387762-592deb58ef4e",
  ],
  "pest-control": [
    "1585412727339-54e4bae3bbf9",
    "1631631480669-535cc43f2327",
    "1584820927498-cfe5211fd8bf",
    "1581578731548-c64695cc6952",
    "1527515637462-cff94eecc1ac",
    "1600585154340-be6161a56a0c",
    "1583947215259-38e31be8751f",
    "1563453392212-326f5e854473",
  ],
  plumber: [
    "1585704032915-c3400ca199e7",
    "1607472586893-edb57bdc0e39",
    "1620626011761-996317b8d101",
    "1581092160562-40aa08e78837",
    "1600585154340-be6161a56a0c",
    "1581094794329-c8112a89af12",
    "1558618666-fcd25c85cd64",
  ],
  tutor: [
    "1503676260728-1c00da094a0b",
    "1580582932707-520aed937b7b",
    "1544717305-2782549b5136",
    "1509062522246-3755977927d7",
    "1523240795612-9a054b0db644",
    "1577896851231-70ef18881754",
    "1522202176988-66273c2fd55f",
    "1568992687947-868a62a9f521",
  ],
};

const DEFAULT_WORK = WORK.handyman ?? MALE_PORTRAITS;
const GALLERY_COUNT = 4;

/** Deterministic string hash so the same provider always gets the same images. */
function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function workList(slug: string): string[] {
  return WORK[slug] ?? DEFAULT_WORK;
}

function organicDate(h: number): Date {
  return new Date(2023 + (h % 3), h % 12, 1 + (h % 27), 8 + (h % 10));
}

async function main() {
  const providersPath = join(seedDir, "providers.json");
  const galleryPath = join(seedDir, "gallery-images.json");

  if (!existsSync(providersPath)) {
    console.error("providers.json not found — aborting.");
    process.exit(1);
  }

  const providers = JSON.parse(readFileSync(providersPath, "utf-8")) as Array<{
    id: string;
    slug: string;
    categoryId: string;
    image: string;
  }>;
  const oldGallery = existsSync(galleryPath)
    ? (JSON.parse(readFileSync(galleryPath, "utf-8")) as Array<{
        providerId: string;
        createdAt: string;
      }>)
    : [];

  // Map provider -> category slug
  const dbProviders = await prisma.provider.findMany({
    select: { id: true, slug: true, category: { select: { slug: true } } },
  });
  const slugByProvider = new Map(dbProviders.map((p) => [p.id, p.category.slug]));

  const newGallery: Array<{
    id: string;
    providerId: string;
    url: string;
    isPrimary: boolean;
    createdAt: string;
  }> = [];

  const usedWorkPerCategory: Record<string, number> = {};

  for (const provider of providers) {
    const catSlug = slugByProvider.get(provider.id) ?? "handyman";
    const work = workList(catSlug);
    const seed = hashString(provider.slug || provider.id);

    // Square profile image: service-matched work shot from the category.
    const workIndex = usedWorkPerCategory[catSlug] ?? seed % work.length;
    usedWorkPerCategory[catSlug] = (workIndex + 1) % work.length;
    provider.image = W + work[workIndex] + SQ;

    // Landscape gallery shots from the same category.
    const galleryIds = [
      work[seed % work.length],
      work[(seed + 1) % work.length],
      work[(seed + 2) % work.length],
      work[(seed + 3) % work.length],
    ];
    const oldCreated = oldGallery.find(
      (g) => g.providerId === provider.id,
    )?.createdAt;

    galleryIds.forEach((id, index) => {
      newGallery.push({
        id: randomUUID(),
        providerId: provider.id,
        url: W + id + LG,
        isPrimary: index === 0,
        createdAt: oldCreated ?? organicDate(seed + index).toISOString(),
      });
    });
  }

  console.log("Updating database…");
  for (const provider of providers) {
    await prisma.provider.update({
      where: { id: provider.id },
      data: { image: provider.image },
    });
  }
  await prisma.galleryImage.deleteMany({});
  await prisma.galleryImage.createMany({ data: newGallery });
  console.log(
    `  ✓ ${providers.length} providers updated, ${newGallery.length} gallery images`,
  );

  writeFileSync(providersPath, JSON.stringify(providers, null, 2));
  writeFileSync(galleryPath, JSON.stringify(newGallery, null, 2));
  console.log("  ✓ seed/providers.json and seed/gallery-images.json rewritten");

  await prisma.$disconnect();
}

void main();
