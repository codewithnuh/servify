"use client";

import { useRouter } from "next/navigation";
import { buildSearchHref, SORT_OPTIONS, type SearchParams } from "./types";

export default function SortSelect({ current }: { current: SearchParams }) {
  const router = useRouter();

  return (
    <select
      id="sort"
      value={current.sort}
      onChange={(e) =>
        router.push(
          buildSearchHref(current, {
            sort: e.target.value as SearchParams["sort"],
            page: 1,
          }),
        )
      }
      className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-white px-3 text-xs font-medium text-foreground shadow-sm outline-none transition-all hover:border-accent/30 focus:border-accent focus:ring-2 focus:ring-accent/20"
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
