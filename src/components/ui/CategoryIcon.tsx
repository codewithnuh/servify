import { createElement } from "react";
import { getCategoryIcon } from "@/lib/category-icons";

interface CategoryIconProps {
  icon: string | null | undefined;
  slug?: string | null;
  className?: string;
}

/**
 * Renders the icon for a category, resolving the string icon key to a
 * lucide icon. Uses createElement so the resolved icon isn't treated as
 * a component created during render (react-hooks/static-components).
 */
export default function CategoryIcon({
  icon,
  slug,
  className = "h-4 w-4",
}: CategoryIconProps) {
  return createElement(getCategoryIcon(icon ?? slug), {
    className,
    "aria-hidden": true,
  });
}
