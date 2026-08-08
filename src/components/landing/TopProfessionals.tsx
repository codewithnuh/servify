import { getFeaturedProviders } from "@/app/actions/providers";
import ProviderCard from "./ProviderCard";

const providers = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Certified Home Cleaner",
    rating: 4.9,
    reviews: 234,
    price: "$45/hr",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
    category: "Cleaning",
    location: "New York, NY",
    verified: true,
    featured: true,
  },
  {
    id: 2,
    name: "James Rodriguez",
    role: "Master Plumber",
    rating: 4.8,
    reviews: 189,
    price: "$65/hr",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop",
    category: "Plumbing",
    location: "Brooklyn, NY",
    verified: true,
    featured: true,
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Licensed Electrician",
    rating: 4.9,
    reviews: 312,
    price: "$70/hr",
    image:
      "https://images.unsplash.com/photo-1624397640146-203b87b8d7c8?w=400&h=300&fit=crop",
    category: "Electrical",
    location: "Los Angeles, CA",
    verified: true,
    featured: false,
  },
  {
    id: 4,
    name: "Michael Torres",
    role: "Interior Painting Pro",
    rating: 4.7,
    reviews: 156,
    price: "$50/hr",
    image:
      "https://images.unsplash.com/photo-1613823508160-45c41d3be4cc?w=400&h=300&fit=crop",
    category: "Painting",
    location: "Chicago, IL",
    verified: false,
    featured: false,
  },
];

export default async function TopProfessionals() {
  const featuredProviders = await getFeaturedProviders();
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Top Rated
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our top-rated professionals
            </h2>
            <p className="mt-3 text-muted">
              Hand-picked, verified, and highly recommended by customers like
              you.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80"
          >
            View All Pros
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProviders.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      </div>
    </section>
  );
}
