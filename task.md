# 🚀 Next.js 15 Learning Roadmap Project

# Local Services Marketplace

> **Goal:** Build a production-style marketplace (like Urban Company, Thumbtack, or Angi) while learning **almost every major feature of Next.js 15 App Router**.

> **Mindset:** Don't focus on *finishing the app*. Focus on *mastering Next.js features* through a real-world project.

---

# 📚 What You'll Learn

| Feature             | Next.js Skill                         |
| ------------------- | ------------------------------------- |
| 🔍 Search           | Server Components + URL Search Params |
| 🎛️ Filters         | URL State                             |
| 👤 Provider Profile | Dynamic Routes                        |
| 🖼️ Gallery         | `next/image` Optimization             |
| ⭐ Reviews           | Server Actions                        |
| 📅 Booking          | Forms + Server Actions                |
| 📊 Dashboard        | Protected Routes                      |
| ❤️ Favorites        | Optimistic UI                         |
| 🗺️ Maps            | Client Components                     |
| 🔎 SEO              | Metadata API                          |
| 📄 Pagination       | URL Search Params                     |
| ♾️ Infinite Scroll  | Client Components                     |
| ⏳ Suspense          | Streaming UI                          |
| ⌛ Loading States    | `loading.tsx`                         |
| ❌ Error Handling    | `error.tsx`                           |
| 🌐 API              | Route Handlers                        |

---

# 🗺️ Development Roadmap

---

# ✅ Phase 1 — Project Foundation

## Goal

Set up the project and establish the architecture.

### Tasks

* [ ] Create Next.js 15 project
* [ ] Configure TypeScript
* [ ] Configure ESLint & Prettier
* [ ] Install Tailwind CSS
* [ ] Setup shadcn/ui
* [ ] Configure absolute imports
* [ ] Create folder structure
* [ ] Setup layouts
* [ ] Configure fonts
* [ ] Configure metadata

### Learn

* App Router
* Layouts
* Route Groups
* Metadata API

---

# ✅ Phase 2 — Landing Page

**Route**

```text
/
```

## Sections

* Hero
* Search Bar
* Popular Categories
* Featured Providers
* Popular Cities
* Testimonials
* Statistics
* CTA

### Mini Tasks

* [ ] Build hero section
* [ ] Add search component
* [ ] Fetch featured providers
* [ ] Fetch categories
* [ ] Display statistics
* [ ] Add testimonials
* [ ] Create CTA section

### Learn

* Server Components
* Parallel Data Fetching
* Metadata

---

# ✅ Phase 3 — Categories

## Route

```text
/categories
```

### Grid

* Electrical
* Plumbing
* Painting
* Cleaning
* Moving
* Tutors
* Mechanics

### Mini Tasks

* [ ] Category card
* [ ] Responsive grid
* [ ] Dynamic links

---

# ✅ Phase 4 — Category Page

## Route

```text
/categories/[slug]
```

Example

```text
Electrical
```

Displays

* Electrician
* Generator Repair
* UPS Installation
* Solar Installation

### Mini Tasks

* [ ] Dynamic routing
* [ ] Fetch services
* [ ] Handle invalid categories

### Learn

* Dynamic Routes
* `not-found.tsx`

---

# ✅ Phase 5 — Search Page

## Route

```text
/search?q=electrician
```

## Filters

* Category
* Area
* Rating
* Verified
* Emergency
* Price
* Featured

## Sorting

* Rating
* Distance
* Experience
* Newest

### Mini Tasks

* [ ] Search input
* [ ] URL search params
* [ ] Filter sidebar
* [ ] Sorting dropdown
* [ ] Pagination
* [ ] Empty state
* [ ] Loading state

### Learn

* URL State
* Search Params
* Server Components

---

# ✅ Phase 6 — Provider Details

## Route

```text
/providers/[slug]
```

## Sections

* Hero
* Business Info
* Gallery
* Services
* Working Hours
* Languages
* Map
* Reviews
* Related Providers

## Buttons

* Call
* WhatsApp
* Book
* Favorite
* Share

### Mini Tasks

* [ ] Provider hero
* [ ] Image gallery
* [ ] Working hours
* [ ] Embedded map
* [ ] Review list
* [ ] Related providers
* [ ] Favorite button

### Learn

* Dynamic Routes
* Streaming
* Suspense
* Image Optimization

---

# ✅ Phase 7 — Booking

## Route

```text
/providers/[slug]/book
```

### Form

* Name
* Phone
* Address
* Date
* Time
* Notes

### Mini Tasks

* [ ] Build form
* [ ] Validate inputs
* [ ] Submit via Server Action
* [ ] Redirect to success page

### Learn

* Forms
* Server Actions

---

# ✅ Phase 8 — Booking Success

## Route

```text
/booking/success
```

### Tasks

* [ ] Success message
* [ ] Booking summary
* [ ] Back to home button

---

# ✅ Phase 9 — Favorites

## Route

```text
/favorites
```

### Tasks

* [ ] Authentication
* [ ] Favorite providers
* [ ] Remove favorites

### Learn

* Optimistic UI
* Protected Routes

---

# ✅ Phase 10 — User Dashboard

## Route

```text
/dashboard
```

### Cards

* Bookings
* Favorites
* Reviews

### Tasks

* [ ] Dashboard layout
* [ ] Stats cards
* [ ] Quick actions

---

# ✅ Phase 11 — My Bookings

## Route

```text
/dashboard/bookings
```

### Statuses

* Pending
* Confirmed
* Completed
* Cancelled

### Tasks

* [ ] Booking table
* [ ] Status badges
* [ ] Booking details

---

# ✅ Phase 12 — My Reviews

## Route

```text
/dashboard/reviews
```

### Tasks

* [ ] Review list
* [ ] Edit review
* [ ] Delete review

---

# ✅ Phase 13 — Provider Dashboard

## Route

```text
/provider
```

### Cards

* Today's Bookings
* Revenue
* Rating
* Reviews
* Completed Jobs

### Tasks

* [ ] Dashboard stats
* [ ] Charts (optional)
* [ ] Recent bookings

---

# ✅ Phase 14 — Provider Gallery

## Route

```text
/provider/gallery
```

### Tasks

* [ ] Upload image
* [ ] Delete image
* [ ] Set primary image

---

# ✅ Phase 15 — Working Hours

## Route

```text
/provider/hours
```

### Tasks

* [ ] Interactive schedule
* [ ] Save availability

---

# ✅ Phase 16 — Provider Reviews

## Route

```text
/provider/reviews
```

### Tasks

* [ ] Reply to reviews
* [ ] Delete replies

---

# ✅ Phase 17 — Settings

## Route

```text
/settings
```

### Tasks

* [ ] Profile
* [ ] Avatar
* [ ] Phone
* [ ] Language

---

# ✅ Phase 18 — City & Area Pages

## Routes

```text
/cities/[slug]
```

```text
/areas/[slug]
```

### Tasks

* [ ] City overview
* [ ] Popular providers
* [ ] Nearby providers

---

# 🧩 Reusable Components Checklist

## Navigation

* [ ] Desktop Navbar
* [ ] Mobile Menu
* [ ] Mega Menu

## Search

* [ ] Search Box
* [ ] Autocomplete
* [ ] Debounce
* [ ] Suggestions

## Filters

* [ ] Sidebar
* [ ] Checkboxes
* [ ] Price Slider

## Provider Card

* [ ] Image
* [ ] Rating
* [ ] Verified Badge
* [ ] Favorite Button
* [ ] Emergency Badge

## Reviews

* [ ] Review Card
* [ ] Rating Stars

## Gallery

* [ ] Carousel
* [ ] Lightbox

## Booking

* [ ] Booking Form
* [ ] Validation

## Misc

* [ ] Breadcrumbs
* [ ] Pagination
* [ ] Skeletons
* [ ] Empty States

---

# ⚙️ Core Features Checklist

## Search

* [ ] Search providers
* [ ] Search by city
* [ ] Search by category

## URL Filters

* [ ] Verified
* [ ] Rating
* [ ] City
* [ ] Price
* [ ] Sort

## Server Actions

* [ ] Add Review
* [ ] Delete Review
* [ ] Add Favorite
* [ ] Remove Favorite
* [ ] Book Provider
* [ ] Update Profile

## Optimistic UI

* [ ] Favorite
* [ ] Review
* [ ] Like

---

# 🚀 Advanced Next.js Features

## Loading & Error Handling

* [ ] `loading.tsx`
* [ ] `error.tsx`
* [ ] `not-found.tsx`

## SEO

* [ ] Metadata
* [ ] Open Graph
* [ ] JSON-LD
* [ ] Canonical URLs

## Images

* [ ] `next/image`
* [ ] Blur placeholders
* [ ] Priority images

## Caching

* [ ] Static Rendering
* [ ] Dynamic Rendering
* [ ] `revalidate`
* [ ] `revalidatePath()`
* [ ] `revalidateTag()`

## Suspense

* [ ] Reviews
* [ ] Gallery
* [ ] Related Providers

## Parallel Routes

* [ ] Gallery
* [ ] Reviews
* [ ] Map

## Intercepting Routes

* [ ] Booking modal
* [ ] Full booking page

## Route Groups

* [ ] `(marketing)`
* [ ] `(app)`
* [ ] `(provider)`
* [ ] `(auth)`

## Middleware

* [ ] Authentication
* [ ] Provider-only routes
* [ ] Redirects

## API Routes

* [ ] `GET /api/providers`
* [ ] `GET /api/categories`
* [ ] `POST /api/bookings`
* [ ] `POST /api/reviews`

---

# 🔐 Authentication

### Roles

* [ ] Guest
* [ ] User
* [ ] Provider
* [ ] Admin

### Tasks

* [ ] Sign up
* [ ] Login
* [ ] Logout
* [ ] Protected routes
* [ ] Role-based access

---

# 👑 Admin Panel (Optional)

```text
/admin
```

### Manage

* [ ] Categories
* [ ] Cities
* [ ] Areas
* [ ] Providers
* [ ] Services
* [ ] Reviews
* [ ] Bookings
* [ ] Featured Providers

---

# 📁 Suggested App Router Structure

```text
app/
├── (marketing)
│   ├── page.tsx
│   ├── categories/
│   ├── cities/
│   └── search/
│
├── (app)
│   ├── dashboard/
│   ├── favorites/
│   └── settings/
│
├── (provider)
│   ├── provider/
│   ├── gallery/
│   ├── reviews/
│   └── hours/
│
├── providers/
│   └── [slug]/
│       ├── page.tsx
│       ├── loading.tsx
│       ├── error.tsx
│       ├── not-found.tsx
│       ├── book/
│       └── @modal/
│
├── api/
└── middleware.ts
```

---

# 🌟 Stretch Goals

* [ ] GPS-based provider search
* [ ] Distance calculations
* [ ] Interactive map view
* [ ] Availability checker
* [ ] "Open Now" filter
* [ ] "Available Today" filter
* [ ] Recently viewed providers
* [ ] Compare providers
* [ ] Shareable search URLs
* [ ] Infinite scrolling
* [ ] Cursor pagination
* [ ] Provider analytics dashboard
* [ ] Email notifications (mocked)
* [ ] SMS notifications (mocked)
* [ ] Structured Data (JSON-LD)
* [ ] Dark mode
* [ ] Accessibility improvements
* [ ] Keyboard navigation
* [ ] Responsive design

---

# 🎯 Final Outcome

By completing this project, you'll gain hands-on experience with nearly every major **Next.js 15 App Router** capability:

* ✅ Server Components
* ✅ Client Components
* ✅ Server Actions
* ✅ Route Handlers
* ✅ Dynamic Routing
* ✅ Nested Layouts
* ✅ Loading & Error Boundaries
* ✅ Streaming with Suspense
* ✅ Metadata API
* ✅ Caching & Revalidation
* ✅ Authentication
* ✅ Middleware
* ✅ Optimistic UI
* ✅ URL-Driven State
* ✅ Production-grade Project Structure

---

# 📈 Progress Tracker

## Phase Progress

* [ ] Phase 1 — Project Foundation
* [ ] Phase 2 — Landing Page
* [ ] Phase 3 — Categories
* [ ] Phase 4 — Category Page
* [ ] Phase 5 — Search
* [ ] Phase 6 — Provider Details
* [ ] Phase 7 — Booking
* [ ] Phase 8 — Booking Success
* [ ] Phase 9 — Favorites
* [ ] Phase 10 — User Dashboard
* [ ] Phase 11 — My Bookings
* [ ] Phase 12 — My Reviews
* [ ] Phase 13 — Provider Dashboard
* [ ] Phase 14 — Provider Gallery
* [ ] Phase 15 — Working Hours
* [ ] Phase 16 — Provider Reviews
* [ ] Phase 17 — Settings
* [ ] Phase 18 — City & Area Pages
* [ ] Stretch Goals

> 💡 **Tip:** Treat each checkbox as a small milestone. Commit your code after completing each mini task (e.g., `feat(search): add URL-based filters`, `feat(provider): build gallery section`) to build a clean, professional Git history.
