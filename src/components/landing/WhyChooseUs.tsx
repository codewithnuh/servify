const benefits = [
  {
    title: "Verified Professionals",
    desc: "Every pro is vetted, background-checked, and verified before joining our platform.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Transparent Pricing",
    desc: "See upfront rates with no hidden fees. Compare quotes and choose what fits your budget.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    title: "Satisfaction Guarantee",
    desc: "Not happy with the service? We'll make it right or your money back — no questions asked.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    title: "Easy Booking",
    desc: "Book in seconds with our streamlined platform. Schedule appointments that fit your calendar.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="border-y border-border/50 bg-accent/[0.02] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats Bar */}
        <div className="mb-16 grid grid-cols-2 gap-6 rounded-2xl border border-border/60 bg-white p-6 sm:p-8 lg:grid-cols-4">
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "10K+", label: "Certified Pros" },
            { value: "150+", label: "Cities Covered" },
            { value: "4.8", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="block text-3xl font-bold text-foreground sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 block text-xs text-muted sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Why Servify
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for trust and convenience
          </h2>
          <p className="mt-3 text-muted">
            We make finding reliable local professionals effortless, so you can
            focus on what matters.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-xl border border-border/60 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-2.5 text-accent">
                {benefit.icon}
              </div>
              <h3 className="font-semibold text-foreground">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
