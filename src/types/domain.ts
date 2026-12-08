// src/types/domain.ts

export type ISODateString = string; // e.g. "2025-03-15"

export type CurrencyCode = "KES" | "USD";

export type ProgramStatus = "active" | "completed" | "upcoming";

export type BeneficiaryGroup =
  | "women"
  | "youth"
  | "persons-with-disabilities"
  | "vulnerable-communities";

export interface MediaAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface SocialLink {
  platform: "facebook" | "linkedin" | "x" | "instagram" | "youtube";
  label: string;
  url: string;
}

export interface OrganizationProfile {
  name: string;
  legalName: string;
  foundedYear: number;
  country: string;
  tagline: string;
  aboutParagraphs: string[];
  vision: string;
  mission: string;
  objectives: {
    id: string;
    order: number;
    title: string;
    description?: string;
  }[];
  contact: {
    addressLine: string;
    city: string;
    country: string;
    phones: string[];
    email: string;
    officeHours?: string;
  };
  socials: SocialLink[];
}

export interface FocusArea {
  id: string;
  slug: string;
  order: number;
  title: string;
  summary: string;
  iconName:
    | "graduation-cap"
    | "megaphone"
    | "heart-handshake"
    | "sprout";
  targetGroups: BeneficiaryGroup[];
}

export interface Partner {
  id: string;
  name: string;
  slug: string;
  role?: string;
  websiteUrl?: string;
  logo?: MediaAsset;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: number;
  suffix?: string; // e.g. "+"
  unit?: string;   // e.g. "Mobility Aids", "Beneficiaries"
  year?: number;
  context: string;
  featuredOnHome?: boolean;
}

export interface ImpactOutcome {
  id: string;
  title: string;
  description: string;
  category: "mobility" | "quality-of-life" | "economic" | "social-inclusion";
}

export interface AssessmentFramework {
  title: string;
  summary: string;
  methodology: string[];
  trackedIndicators: string[];
}

export interface ProgramProject {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: "vocational-training" | "resource-distribution" | "advocacy" | "flagship-project";
  status: ProgramStatus;
  featured: boolean;
  location: {
    constituency?: string;
    county: string;
    country: string;
  };
  summary: string;
  bodyParagraphs: string[];
  objectives: string[];
  beneficiaryGroups: BeneficiaryGroup[];
  partnerSlugs: string[];
  metrics: ImpactMetric[];
  outcomes?: ImpactOutcome[];
  assessmentFramework?: AssessmentFramework;
  coverImage?: MediaAsset;
  gallery?: MediaAsset[];
  publishedAt: ISODateString;
  updatedAt: ISODateString;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  bodyParagraphs: string[];
  category: "program-update" | "community" | "award" | "partnership";
  location?: string;
  publishedAt: ISODateString;
  coverImage?: MediaAsset;
  relatedProgramSlug?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  location?: string;
  programSlug?: string;
  avatar?: MediaAsset;
}

/**
 * Donation Channels — Phase 1 supports static manual instructions (M-Pesa Paybill).
 * Phase 2 can add `"mpesa-stk"` or `"card"` variants without breaking existing UI.
 */
export interface MpesaPaybillChannel {
  type: "mpesa-paybill";
  id: string;
  label: string;
  businessNumber: string; // "400200"
  accountNumber: string;  // "01100417905001"
  recipientName: string;  // "EDITH NYENZE FOUNDATION"
  currency: "KES";
  steps: string[];
  active: boolean;
}

export interface BankTransferChannel {
  type: "bank-transfer";
  id: string;
  label: string;
  bankName: string;
  branch?: string;
  accountName: string;
  accountNumber: string;
  swiftCode?: string;
  currency: CurrencyCode;
  active: boolean;
}

export type DonationChannel = MpesaPaybillChannel | BankTransferChannel;

export interface DonationImpactTier {
  id: string;
  amount: number;
  currency: CurrencyCode;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface DonationPageContent {
  headline: string;
  introParagraphs: string[];
  closingCallout: string;
  channels: DonationChannel[];
  impactTiers: DonationImpactTier[];
}

/**
 * Phase 2-ready form payload contracts (validated via Zod in Phase 1).
 */
export type InquiryType =
  | "general"
  | "partnership"
  | "volunteer"
  | "mobility-aid-referral"
  | "donation-support";

export interface ContactSubmissionInput {
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  inquiryType: InquiryType;
  message: string;
}

/**
 * Repository contract:
 * Phase 1 resolves synchronously/async from src/content/*.ts
 * Phase 2 swaps implementation to Supabase / PostgreSQL with zero page refactoring.
 */
export interface FoundationRepository {
  getOrganization(): Promise<OrganizationProfile>;
  getFocusAreas(): Promise<FocusArea[]>;
  getPrograms(): Promise<ProgramProject[]>;
  getProgramBySlug(slug: string): Promise<ProgramProject | null>;
  getPartners(): Promise<Partner[]>;
  getFeaturedMetrics(): Promise<ImpactMetric[]>;
  getTestimonials(): Promise<Testimonial[]>;
  getNewsArticles(): Promise<NewsArticle[]>;
  getNewsArticleBySlug(slug: string): Promise<NewsArticle | null>;
  getDonationContent(): Promise<DonationPageContent>;
}