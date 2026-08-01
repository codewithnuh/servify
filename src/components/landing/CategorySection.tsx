import Link from "next/link";
import {
  FcHome,
  FcServices,
  FcElectricalSensor,
  FcLandscape,
  FcShipped,

  FcTreeStructure,
  FcSupport,
  FcInspection,
} from "react-icons/fc";
import {FaTree} from 'react-icons/fa'
import { HiArrowRight } from "react-icons/hi";
import type { Category } from "@prisma/client";

type CategoryListProps = {
  categories: Category[];
};

export default function CategorySection({categories}:CategoryListProps) {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Top Divider */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#1D6FEB]/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#1D6FEB] px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            Service Categories
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#0F172A] md:text-5xl">
            Find the right professional{" "}
            <span className="text-[#1D6FEB]">for every job</span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#64748B]">
            Explore our network of trusted service providers across dozens of
            professional categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;

            return (
              <Link key={cat.slug} href={cat.slug} className="group">
                <div
                  className="
                    relative flex flex-col gap-4 rounded-2xl
                    border border-[#E2E8F0] bg-white
                    p-6 shadow-sm
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#1D6FEB]/30
                    hover:shadow-[0_12px_40px_rgba(29,111,235,0.10)]
                  "
                >
                  {/* Left Accent */}
                  <div className="absolute bottom-6 left-0 top-6 w-[3px] rounded-full bg-[#1D6FEB] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Icon */}
                  <div
                    className="
                      flex h-14 w-14 items-center justify-center
                      rounded-xl bg-[#EEF4FF]
                      transition-all duration-300
                      group-hover:bg-[#E3EEFF]
                      group-hover:scale-105
                    "
                  >
                    {cat.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-base font-semibold tracking-tight text-[#0F172A]">
                      {cat.name}
                    </h3>


                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                    <span className="text-sm font-semibold text-[#64748B] transition-colors duration-200 group-hover:text-[#1D6FEB]">
                      Browse pros
                    </span>

                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] transition-all duration-300 group-hover:border-[#1D6FEB] group-hover:bg-[#1D6FEB]">
                      <HiArrowRight className="h-3.5 w-3.5 text-[#64748B] transition-colors duration-300 group-hover:text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer Button */}
        <div className="mt-12 text-center">
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-[#1D6FEB] px-6 py-2.5 text-sm font-semibold text-[#1D6FEB] transition-all duration-200 hover:bg-[#1D6FEB] hover:text-white"
          >
            View all categories
            <HiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
