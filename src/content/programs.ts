// src/content/programs.ts
import type { ProgramProject } from "@/types/domain";

export const PROGRAMS: ProgramProject[] = [
  {
    id: "prog-wheelchair-donation",
    slug: "wheelchair-donation-project",
    title: "Wheelchair & Mobility Aid Donation Project",
    shortTitle: "Wheelchair Donation",
    category: "flagship-project",
    status: "active",
    featured: true,
    location: {
      constituency: "Kitui West Constituency",
      county: "Kitui County",
      country: "Kenya",
    },
    summary:
      "Identifying and equipping individuals with physical disabilities across Kitui West Constituency with wheelchairs, walking frames, and essential assistive devices.",
    bodyParagraphs: [
      "The Wheelchair Donation Project exemplifies our commitment to creating sustainable and measurable change, directly improving the lives of individuals with physical disabilities. The project identifies individuals with mobility challenges across Kitui West Constituency in Kitui County, Kenya.",
      "Based on a comprehensive baseline survey, over 300 individuals living with disabilities were identified as needing mobility aids, including wheelchairs, walking frames, and other assistive devices.",
      "Through partnerships with Hope Mobility and the National Council for Persons with Disabilities (NCPWD), the Foundation secured 300 mobility aids for distribution. This builds on the previous phase, which reached 221 beneficiaries, expanding community engagement to ensure inclusive reach across the constituency.",
    ],
    objectives: [
      "Enhance mobility for persons living with disabilities.",
      "Improve access to social services, education, healthcare, and economic opportunities for beneficiaries.",
      "Foster independence and dignity among persons with disabilities.",
      "Reduce the economic and social burden on families and caregivers by empowering beneficiaries toward self-reliance.",
    ],
    beneficiaryGroups: ["persons-with-disabilities", "vulnerable-communities"],
    partnerSlugs: ["hope-mobility", "ncpwd"],
    metrics: [
      {
        id: "metric-wheelchair-secured",
        label: "Mobility Aids Secured",
        value: 300,
        unit: "Assistive Devices",
        year: 2025,
        context:
          "Wheelchairs, walking frames, and assistive devices secured with Hope Mobility and NCPWD for Kitui West.",
        featuredOnHome: true,
      },
      {
        id: "metric-wheelchair-prior",
        label: "Previous Phase Beneficiaries",
        value: 221,
        unit: "Beneficiaries Reached",
        year: 2024,
        context:
          "Individuals reached in the preceding mobility distribution cycle prior to the 300-device expansion.",
        featuredOnHome: true,
      },
    ],
    outcomes: [
      {
        id: "outcome-mobility",
        title: "Enhanced Mobility",
        description:
          "Beneficiaries experience meaningful improvements in mobility, enabling active participation in community and economic activities.",
        category: "mobility",
      },
      {
        id: "outcome-qol",
        title: "Improved Quality of Life",
        description:
          "Access to mobility aids strengthens access to essential services and reduces daily dependency on family members and caregivers.",
        category: "quality-of-life",
      },
      {
        id: "outcome-economic",
        title: "Economic Empowerment",
        description:
          "Greater mobility opens pathways to entrepreneurial ventures and employment opportunities, contributing directly to poverty alleviation.",
        category: "economic",
      },
      {
        id: "outcome-inclusion",
        title: "Social Inclusion",
        description:
          "Improved mobility expands participation in community life as well as access to education and healthcare services.",
        category: "social-inclusion",
      },
    ],
    assessmentFramework: {
      title: "Baseline & End-Line Impact Assessment",
      summary:
        "The project uses a structured impact assessment framework combining baseline and end-line surveys to quantify measurable changes in beneficiaries' lives.",
      methodology: [
        "Comprehensive constituency-wide baseline survey to identify mobility needs",
        "Coordinated community engagement with disability partners during distribution",
        "End-line follow-up surveys to measure post-distribution outcomes",
      ],
      trackedIndicators: [
        "Overall personal mobility and independence levels",
        "Access to education and healthcare services",
        "Household income generation and economic participation",
      ],
    },
    publishedAt: "2025-01-15",
    updatedAt: "2026-01-15",
  },
  {
    id: "prog-vocational-training",
    slug: "inclusive-vocational-training",
    title: "Inclusive Vocational Training Programs",
    shortTitle: "Vocational Training",
    category: "vocational-training",
    status: "active",
    featured: true,
    location: {
      county: "Kitui County",
      country: "Kenya",
    },
    summary:
      "Partnering with local institutions to deliver practical skills training tailored to youth, women, and persons with disabilities.",
    bodyParagraphs: [
      "We partner with local institutions to deliver practical vocational training designed around the real needs of youth, women, and persons with disabilities.",
      "By combining technical skills with life skills and financial literacy, the program equips participants for sustainable employability and independent enterprise.",
    ],
    objectives: [
      "Deliver market-relevant vocational skills tailored to marginalized learners.",
      "Strengthen financial literacy and workplace readiness.",
      "Bridge graduates into local employment or micro-enterprise opportunities.",
    ],
    beneficiaryGroups: ["women", "youth", "persons-with-disabilities"],
    partnerSlugs: [],
    metrics: [],
    publishedAt: "2024-06-01",
    updatedAt: "2026-01-15",
  },
  {
    id: "prog-resource-distribution",
    slug: "resource-distribution-initiatives",
    title: "Resource Distribution Initiatives",
    shortTitle: "Resource Distribution",
    category: "resource-distribution",
    status: "active",
    featured: true,
    location: {
      county: "Kitui County",
      country: "Kenya",
    },
    summary:
      "Distributing essential items—including mobility aids and educational materials—directly to underserved communities.",
    bodyParagraphs: [
      "Our Resource Distribution Initiatives address immediate material barriers facing vulnerable households by putting essential tools directly into community hands.",
      "Distributions prioritize assistive mobility devices and educational materials that unlock long-term participation in schooling, healthcare, and community life.",
    ],
    objectives: [
      "Provide mobility aids and educational materials to underserved households.",
      "Coordinate equitable distribution through local community structures.",
      "Remove material barriers that keep vulnerable residents excluded from public services.",
    ],
    beneficiaryGroups: ["persons-with-disabilities", "youth", "vulnerable-communities"],
    partnerSlugs: ["hope-mobility", "ncpwd"],
    metrics: [],
    publishedAt: "2024-06-01",
    updatedAt: "2026-01-15",
  },
  {
    id: "prog-community-advocacy",
    slug: "community-advocacy-campaigns",
    title: "Community Advocacy Campaigns",
    shortTitle: "Community Advocacy",
    category: "advocacy",
    status: "active",
    featured: true,
    location: {
      county: "Kitui County",
      country: "Kenya",
    },
    summary:
      "Collaborating with government agencies and NGOs to raise public awareness, champion disability rights, and advance social inclusion.",
    bodyParagraphs: [
      "We collaborate with government agencies and non-governmental organizations to raise public awareness and champion social inclusion for marginalized communities.",
      "Through sustained grassroots advocacy and institutional partnerships, the Edith Nyenze Foundation works to dismantle stigma and build a future where opportunities are accessible to all.",
    ],
    objectives: [
      "Raise public awareness on the rights and dignity of persons with disabilities.",
      "Build durable coalitions with government agencies and civil society partners.",
      "Promote equitable policies and inclusive community spaces.",
    ],
    beneficiaryGroups: [
      "women",
      "youth",
      "persons-with-disabilities",
      "vulnerable-communities",
    ],
    partnerSlugs: ["ncpwd"],
    metrics: [],
    publishedAt: "2024-06-01",
    updatedAt: "2026-01-15",
  },
];