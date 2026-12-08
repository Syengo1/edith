// src/content/media.ts
import type { MediaAsset } from "@/types/domain";

export interface PhotoSlotConfig {
  /**
   * Populate `asset` once the verified community photograph is saved in `public/images/...`.
   * Recommended format: WebP or JPEG, <= 350 KB, landscape 16:10 or 4:3.
   */
  asset?: MediaAsset;
  fallbackLabel: string;
  fallbackCaption: string;
  locationTag?: string;
}

export const SITE_MEDIA: Record<
  | "homeHero"
  | "wheelchairFlagship"
  | "aboutCommunity"
  | "vocationalProgram"
  | "resourceProgram"
  | "advocacyProgram",
  PhotoSlotConfig
> = {
  homeHero: {
    // asset: {
    //   src: "/images/hero/kitui-west-community-outreach.webp",
    //   alt: "Community members gathered during an Edith Nyenze Foundation outreach event in Kitui West",
    //   caption: "Community outreach & inclusion in Kitui West Constituency",
    // },
    fallbackLabel: "Community-Led Empowerment",
    fallbackCaption:
      "Working directly with women, youth, and persons with disabilities across Kenya.",
    locationTag: "Kitui West & Karen, Nairobi",
  },
  wheelchairFlagship: {
    // asset: {
    //   src: "/images/programs/wheelchair-distribution-kitui-west.webp",
    //   alt: "Beneficiaries receiving wheelchairs through the Edith Nyenze Foundation, Hope Mobility, and NCPWD partnership",
    //   caption: "300 mobility aids secured in partnership with Hope Mobility & NCPWD",
    // },
    fallbackLabel: "Wheelchair & Mobility Aid Distribution",
    fallbackCaption:
      "300 assistive devices secured for Kitui West following 221 beneficiaries reached previously.",
    locationTag: "Kitui West Constituency",
  },
  aboutCommunity: {
    // asset: {
    //   src: "/images/hero/foundation-team-community.webp",
    //   alt: "Edith Nyenze Foundation leadership and local community partners during field engagement",
    //   caption: "Founded in Kenya in 2021 to bridge vulnerability and opportunity",
    // },
    fallbackLabel: "Grassroots Presence Since 2021",
    fallbackCaption:
      "Partnering with local institutions, caregivers, and disability advocates.",
    locationTag: "Kenya",
  },
  vocationalProgram: {
    // asset: {
    //   src: "/images/programs/vocational-training.webp",
    //   alt: "Youth and women participating in practical vocational skills training",
    // },
    fallbackLabel: "Inclusive Vocational Training",
    fallbackCaption: "Practical technical skills, life skills, and financial literacy.",
    locationTag: "Kitui County",
  },
  resourceProgram: {
    // asset: {
    //   src: "/images/programs/resource-distribution.webp",
    //   alt: "Distribution of mobility aids and educational materials to underserved households",
    // },
    fallbackLabel: "Resource Distribution",
    fallbackCaption: "Assistive mobility devices and essential educational supplies.",
    locationTag: "Kitui County",
  },
  advocacyProgram: {
    // asset: {
    //   src: "/images/programs/community-advocacy.webp",
    //   alt: "Community leaders and stakeholders in a disability inclusion awareness forum",
    // },
    fallbackLabel: "Community Advocacy",
    fallbackCaption: "Promoting disability rights and inclusive public spaces.",
    locationTag: "Kitui County",
  },
};