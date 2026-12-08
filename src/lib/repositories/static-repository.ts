// src/lib/repositories/static-repository.ts
import type {
  DonationPageContent,
  FocusArea,
  FoundationRepository,
  ImpactMetric,
  NewsArticle,
  OrganizationProfile,
  Partner,
  ProgramProject,
  Testimonial,
} from "@/types/domain";
import { DONATION_CONTENT } from "@/content/donations";
import { FEATURED_METRICS, TESTIMONIALS } from "@/content/impact";
import { NEWS_ARTICLES } from "@/content/news";
import { FOCUS_AREAS, ORGANIZATION, PARTNERS } from "@/content/organization";
import { PROGRAMS } from "@/content/programs";

export const staticFoundationRepository: FoundationRepository = {
  async getOrganization(): Promise<OrganizationProfile> {
    return {
      ...ORGANIZATION,
      objectives: [...ORGANIZATION.objectives].sort((a, b) => a.order - b.order),
    };
  },

  async getFocusAreas(): Promise<FocusArea[]> {
    return [...FOCUS_AREAS].sort((a, b) => a.order - b.order);
  },

  async getPrograms(): Promise<ProgramProject[]> {
    return [...PROGRAMS].sort((a, b) => {
      if (a.category === "flagship-project" && b.category !== "flagship-project") {
        return -1;
      }
      if (b.category === "flagship-project" && a.category !== "flagship-project") {
        return 1;
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  },

  async getProgramBySlug(slug: string): Promise<ProgramProject | null> {
    const program = PROGRAMS.find((item) => item.slug === slug);
    return program ?? null;
  },

  async getPartners(): Promise<Partner[]> {
    return [...PARTNERS];
  },

  async getFeaturedMetrics(): Promise<ImpactMetric[]> {
    return FEATURED_METRICS.filter((metric) => metric.featuredOnHome !== false);
  },

  async getTestimonials(): Promise<Testimonial[]> {
    return [...TESTIMONIALS];
  },

  async getNewsArticles(): Promise<NewsArticle[]> {
    return [...NEWS_ARTICLES].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
  },

  async getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
    const article = NEWS_ARTICLES.find((item) => item.slug === slug);
    return article ?? null;
  },

  async getDonationContent(): Promise<DonationPageContent> {
    return {
      ...DONATION_CONTENT,
      channels: DONATION_CONTENT.channels.filter((channel) => channel.active),
    };
  },
};