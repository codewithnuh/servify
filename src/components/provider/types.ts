import type {
  ProviderDetail as ProviderDetailData,
  ProviderCard as RelatedProviderData,
} from "@/app/actions/providers";

export type ProviderDetail = ProviderDetailData;
export type RelatedProvider = RelatedProviderData;

export type WorkingHour = ProviderDetail["workingHours"][number];
export type ProviderService = ProviderDetail["services"][number];
export type GalleryImage = ProviderDetail["galleryImages"][number];
