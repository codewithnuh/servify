<div align="center">

# 🔧 Servify — Local Services Marketplace

**Find, compare, and book trusted local service professionals in Pakistan.**

Built with **Next.js 16 · React 19 · TypeScript · Prisma · PostgreSQL** — powered entirely by **Server Actions**, with a custom **JWT + one-time recovery code** authentication system.

![Next.js](https://img.shields.io/badge/Next.js%2016-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React%2019-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%20v4-06B6D4?logo=tailwindcss&logoColor=white)
![HeroUI](https://img.shields.io/badge/HeroUI%20v3-7C3AED)

</div>

---

## ✨ Features

### 🛍️ Marketplace
- **Landing page** — hero search, category grid, top-rated professionals, emergency services, featured cities, and app promo.
- **Search & filtering** — URL-driven search with category, city, price-range, and emergency filters, plus sorting (rating / newest / price) and pagination. Shareable URLs (`/search?city=lahore&category=electrician`).
- **Category pages** — 12 service categories with their providers.
- **Provider profiles** — about, services offered, ratings & reviews, working hours, photo gallery, contact cards (call / WhatsApp / address), embedded location map, related professionals, and a sticky booking sidebar.

### 📅 Bookings & Reviews
- **Booking flow** — request a booking from the provider's page (`/provider/[slug]/book`) with date/time picker, address, and notes, landing on a confirmation page. Bookings attach to your account when you're logged in.
- **Reviews** — star-rating review form; the provider's aggregate rating and count are recalculated transactionally with each review.

### 🔐 Authentication (zero third-party auth services)
- **Email + password** sign-up/login with **bcrypt** hashing.
- **JWT sessions** via [`jose`](https://github.com/panva/jose) — httpOnly, same-site cookies, 30-day expiry.
- **One-time recovery codes** — instead of a "forgot password" email flow, every account gets **10 one-time codes** (`XXXX-XXXX-XXXX`) on sign-up, delivered as a downloadable `codes.txt`. Each code works **exactly once**; regenerate a fresh set anytime from the account page (old codes become invalid).
- **Protected routes** enforced in `src/proxy.ts` (Next 16's middleware convention) — `/account` requires a session; logged-in users are bounced off `/login` & `/signup`.
- **Account dashboard** — profile, password change, recovery-code status/regeneration, and a "My bookings" list.

### 🧱 Engineering
- **Zero Next.js API routes** — all data fetching and mutations go through **Server Actions** with `zod` validation.
- **No external auth provider** — auth is hand-rolled on `jose` + `bcryptjs`, keeping the dependency footprint small.
- Polished UX — custom **404**, global error boundary, per-route `loading`/`error` boundaries, skip-to-content link, keyboard-accessible menus, and a graceful image fallback.
- **Real Unsplash photos** — 150 unique, service-matched provider images + 600 gallery shots seeded from the Unsplash CDN (no API key required).

---

## 🧰 Tech Stack

| Layer      | Choice                                                              |
| ---------- | ------------------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router, Turbopack)            |
| UI         | React 19, [Tailwind CSS v4](https://tailwindcss.com), [HeroUI v3](https://heroui.com) |
| Icons      | [lucide-react](https://lucide.dev)                                  |
| ORM        | [Prisma 6](https://prisma.io) + PostgreSQL                          |
| Auth       | [jose](https://github.com/panva/jose) (JWT) + [bcryptjs](https://github.com/dcodeIO/bcrypt.js) |
| Validation | [zod](https://zod.dev)                                              |
| Env        | [`@t3-oss/env-nextjs`](https://env.t3.gg)                           |
| Package    | pnpm                                                                 |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 20+** and **pnpm** (`npm i -g pnpm`)
- A **PostgreSQL** database (local, Docker, or cloud — e.g. Neon/Supabase)

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://postgres:password@localhost:5432/local-service-finder"

# Secret used to sign session JWTs — generate one with:
#   node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
AUTH_SECRET=""
```

> `AUTH_SECRET` is validated at startup (minimum 16 chars). The app will refuse to boot without it.

### 3. Set up the database

The repo includes migrations, so you can apply them directly:

```bash
# Option A — apply the committed migrations (recommended)
pnpm db:migrate

# Option B — sync the schema without migrations
pnpm db:push
```

Or use the included helper to spin up a local Postgres container:

```bash
./start-database.sh   # Docker/Podman (WSL on Windows)
```

### 4. Seed demo data

```bash
pnpm seed                      # categories, cities, providers, services, reviews, bookings, users
pnpm tsx prisma/seed-images.ts # real Unsplash photos (requires internet)
```

### 5. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🗂️ Project Structure

```
├── prisma/
│   ├── schema.prisma          # Prisma schema (User, RecoveryCode, Provider, Booking, …)
│   ├── seed.ts                # Base seed data
│   └── seed-images.ts         # Unsplash image seeder
├── seed/                      # JSON fixtures (categories, providers, reviews, …)
└── src/
    ├── app/
    │   ├── actions/           # All Server Actions (auth, bookings, reviews, search…)
    │   ├── account/           # Protected user dashboard
    │   ├── booking/success/   # Booking confirmation page
    │   ├── categories/        # Category listing + detail
    │   ├── login/  signup/    # Authentication pages
    │   ├── provider/[slug]/   # Provider profile + booking pages
    │   ├── search/            # URL-driven marketplace search
    │   ├── layout.tsx         # Root layout (global navbar + footer)
    │   ├── not-found.tsx      # Custom 404
    │   ├── error.tsx          # Global error boundary
    │   └── proxy.ts           # Route protection (Next 16 proxy convention)
    ├── components/
    │   ├── account/  auth/  booking/  category/
    │   ├── landing/           # Landing page sections
    │   ├── provider/  search/ # Feature components
    │   └── ui/                # Shared primitives (ProviderImage, StarRating…)
    ├── lib/
    │   ├── auth/              # jwt.ts, session.ts, password.ts, codes.ts
    │   └── format.ts          # PKR price / date formatting
    └── server/db.ts           # Prisma client singleton
```

---

## 🔐 How Authentication Works

There is **no forgot-password email flow**. Instead:

1. **Sign up** → a bcrypt hash is stored for your password, and **10 recovery codes** are generated. Only the **SHA-256 hashes** of the codes are stored — the plaintext is shown once on screen and downloadable as `codes.txt`.
2. **Log in** → email + password creates a 30-day JWT session (httpOnly cookie).
3. **Forgot your password or session expired?** → use an unused recovery code from `codes.txt`. The code is consumed atomically and can never be reused.
4. **Codes run out?** → regenerate a fresh set from **My Account → Recovery codes**. This invalidates every old code instantly.
5. **Change password** → available in **My Account** (requires the current password).

> ⚠️ Keep `codes.txt` safe — anyone with your codes can access your account, and if you lose your password *and* use up all codes, the account can only be recovered by regenerating while still logged in.

---

## 📜 Available Scripts

| Script                | Description                                |
| --------------------- | ------------------------------------------ |
| `pnpm dev`            | Start the dev server (Turbopack)           |
| `pnpm build`          | Production build                           |
| `pnpm start`          | Start the production server                |
| `pnpm lint`           | ESLint over `src/`                         |
| `pnpm typecheck`      | TypeScript type-checking (`tsc --noEmit`)  |
| `pnpm check`          | Lint + typecheck                           |
| `pnpm format:write`   | Format all code with Prettier              |
| `pnpm seed`           | Seed the database with demo data           |
| `pnpm tsx prisma/seed-images.ts` | Seed Unsplash provider images    |
| `pnpm db:migrate`     | Apply committed migrations                 |
| `pnpm db:push`        | Push schema directly to the database       |
| `pnpm db:generate`    | Create a new migration + regenerate client |
| `pnpm db:studio`      | Open Prisma Studio                         |

---

## ☁️ Deployment (Vercel)

1. Push the repo to GitHub and import it into [Vercel](https://vercel.com).
2. Provision a PostgreSQL database (e.g. **Neon** or **Supabase**).
3. Add the environment variables in Vercel:
   - `DATABASE_URL` — your managed Postgres connection string
   - `AUTH_SECRET` — a fresh random secret (never reuse a local one)
4. Run `pnpm db:migrate` against the production database (one-time).
5. Deploy. The framework preset (Next.js) is detected automatically.

---

## 🛣️ Roadmap

- [x] Favorites ("save a pro") with an account-backed list
- [ ] Rate limiting on login / recovery-code attempts
- [ ] Provider-side accounts + dashboard (accept bookings, manage availability)
- [ ] Search geolocation & radius filtering
- [ ] Online payments (accept bookings with advance payment)

---

## 📄 License

MIT © Servify

---

<div align="center">
Made with ☕ in Pakistan By Noor ul hassan
</div>
