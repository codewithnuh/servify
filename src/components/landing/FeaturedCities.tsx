import Image from "next/image";

const cities = [
  {
    name: "New York City",
    area: "Manhattan, Brooklyn, Queens & more",
    pros: "3,200+ pros",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=250&fit=crop",
  },
  {
    name: "Los Angeles",
    area: "Downtown, Hollywood, Santa Monica & more",
    pros: "2,800+ pros",
    image:
      "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=400&h=250&fit=crop",
  },
  {
    name: "Chicago",
    area: "Loop, Lincoln Park, Wicker Park & more",
    pros: "2,100+ pros",
    image:
      "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=400&h=250&fit=crop",
  },
  {
    name: "San Francisco",
    area: "SOMA, Mission, Marina & more",
    pros: "1,900+ pros",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=250&fit=crop",
  },
  {
    name: "Miami",
    area: "South Beach, Brickell, Coconut Grove & more",
    pros: "1,600+ pros",
    image:
      "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?w=400&h=250&fit=crop",
  },
  {
    name: "Seattle",
    area: "Capitol Hill, Ballard, Fremont & more",
    pros: "1,400+ pros",
    image:
      "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?w=400&h=250&fit=crop",
  },
];

export default function FeaturedCities() {
  return (
    <section className="border-y border-border/50 bg-accent/[0.02] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Coverage
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Available in major cities
          </h2>
          <p className="mt-3 text-muted">
            We&apos;re expanding fast. Check if we&apos;re in your city yet.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <a
              key={city.name}
              href="#"
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-40 overflow-hidden sm:h-44">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-lg font-semibold text-white">
                    {city.name}
                  </h3>
                  <p className="text-xs text-white/80">{city.area}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-muted">{city.pros}</span>
                <span className="text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  Browse Pros &rarr;
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent/80"
          >
            See All Cities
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
      </div>
    </section>
  );
}
