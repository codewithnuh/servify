export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  priceType: "hourly" | "fixed" | "starting_at";
  duration: string;
  popular: boolean;
}

export interface Review {
  id: string;
  userName: string;
  userImage: string;
  rating: number;
  date: string;
  comment: string;
  serviceUsed: string;
  helpful: number;
  verified: boolean;
  reply?: string;
}

export type WorkingHours = Record<
  string,
  { open: string; close: string } | null
>;

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface ProviderDetail {
  id: string;
  slug: string;
  businessName: string;
  category: string;
  subCategory: string;
  rating: number;
  reviewCount: number;
  priceLabel: string;
  startingPrice: number;
  yearsExperience: number;
  completedJobs: number;
  responseTime: string;
  responseRate: number;
  warranty: string;
  emergencyService: boolean;
  availability: "available" | "busy" | "away";
  pricingType: "hourly" | "fixed" | "quote";
  coverImage: string;
  galleryImages: GalleryImage[];
  description: string;
  shortDescription: string;
  highlights: string[];
  trustBadges: string[];
  location: string;
  city: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
  verified: boolean;
  featured: boolean;
  isFavorite: boolean;
  services: Service[];
  workingHours: WorkingHours;
  reviews: Review[];
  relatedProviderIds: string[];
}

export interface RelatedProvider {
  id: string;
  slug: string;
  businessName: string;
  category: string;
  rating: number;
  reviewCount: number;
  priceLabel: string;
  image: string;
  location: string;
  verified: boolean;
  featured: boolean;
}
