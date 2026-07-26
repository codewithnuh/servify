export interface ProviderResult {
  id: string;
  businessName: string;
  category: string;
  categorySlug: string;
  rating: number;
  reviewCount: number;
  priceLabel: string;
  priceMin: number;
  priceMax: number;
  yearsExperience: number;
  verified: boolean;
  featured: boolean;
  emergencyService: boolean;
  responseTime: string;
  image: string;
  location: string;
  city: string;
  area: string;
  services: string[];
  description: string;
  phone: string;
  isFavorite: boolean;
}

export interface SearchMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SearchFilters {
  category: string;
  location: string;
  area: string;
  priceMin: number;
  priceMax: number;
  rating: number;
  experience: string;
  verifiedOnly: boolean;
  featuredOnly: boolean;
  emergencyService: boolean;
  availability: string;
}

export type SortOption =
  | "rating"
  | "reviews"
  | "price_low"
  | "price_high"
  | "experience";

export interface FilterSection {
  id: string;
  label: string;
  count: number;
}

export const DEFAULT_FILTERS: SearchFilters = {
  category: "",
  location: "",
  area: "",
  priceMin: 0,
  priceMax: 500,
  rating: 0,
  experience: "",
  verifiedOnly: false,
  featuredOnly: false,
  emergencyService: false,
  availability: "",
};
