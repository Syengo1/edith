// src/content/news.ts
import type { NewsArticle } from "@/types/domain";

/**
 * Seeded strictly from verified foundation materials.
 * Append additional migrated community updates here once reviewed and approved.
 */
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-kitui-west-mobility-partnership",
    slug: "300-mobility-aids-secured-for-kitui-west-constituency",
    title:
      "300 Mobility Aids Secured for Kitui West Through Hope Mobility & NCPWD Partnership",
    excerpt:
      "Building on 221 beneficiaries reached in the prior phase, the Edith Nyenze Foundation has partnered with Hope Mobility and NCPWD to distribute 300 wheelchairs and assistive devices.",
    bodyParagraphs: [
      "Following a comprehensive baseline survey across Kitui West Constituency in Kitui County, the Edith Nyenze Foundation identified more than 300 individuals living with physical disabilities in urgent need of mobility aids, including wheelchairs and walking frames.",
      "Through a collaborative partnership with Hope Mobility and the National Council for Persons with Disabilities (NCPWD), the Foundation secured 300 mobility aids to expand access to independence, education, healthcare, and economic opportunity.",
      "The initiative builds directly on the momentum of the previous distribution phase, which reached 221 beneficiaries, and incorporates baseline and end-line impact surveys to measure long-term improvements in mobility and livelihoods.",
    ],
    category: "partnership",
    location: "Kitui West Constituency, Kitui County",
    publishedAt: "2025-02-01",
    relatedProgramSlug: "wheelchair-donation-project",
  },
];