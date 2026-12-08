// src/content/organization.ts
import type { FocusArea, OrganizationProfile, Partner } from "@/types/domain";

export const ORGANIZATION: OrganizationProfile = {
  name: "Edith Nyenze Foundation",
  legalName: "Edith Nyenze Foundation",
  foundedYear: 2021,
  country: "Kenya",
  tagline: "Bridging the gap between vulnerability and opportunity.",
  aboutParagraphs: [
    "The Edith Nyenze Foundation was founded and incorporated in Kenya in 2021 with a steadfast commitment to transforming the lives of marginalized populations, including women, youth, persons with disabilities, and other vulnerable members of society. Our work is guided by the belief that sustainable development is achieved when every individual, regardless of their circumstances, is empowered to realize their full potential.",
    "The foundation addresses systemic barriers that perpetuate poverty by focusing on capacity building, advocacy, and access to essential resources. By implementing community-driven and inclusive programs, we aim to bridge the gap between opportunity and vulnerability, fostering resilience and self-reliance among those we serve.",
  ],
  // Verify with the foundation whether "county" (Kitui County) is intentional or should read "country".
  vision:
    "A county where every individual, especially marginalized groups such as women, youth, and persons with disabilities, has equitable access to opportunities, resources, and pathways to prosperity.",
  mission:
    "To break the cycle of poverty by equipping marginalized groups—including women, youth, and persons with disabilities—with the skills, knowledge, and opportunities needed for sustainable livelihoods, employability, and self-reliance.",
  objectives: [
    {
      id: "obj-quality-of-life",
      order: 1,
      title: "Improve quality of life for vulnerable groups",
      description:
        "Expand access to essential services, assistive devices, and community-based support systems.",
    },
    {
      id: "obj-employability",
      order: 2,
      title: "Empower vulnerable groups for employability",
      description:
        "Equip women, youth, and persons with disabilities with practical vocational, life, and financial skills.",
    },
    {
      id: "obj-sustainable-livelihoods",
      order: 3,
      title: "Provide sustainable livelihoods",
      description:
        "Create pathways to economic independence through entrepreneurship support, mentorship, and inclusive opportunities.",
    },
  ],
  contact: {
    addressLine: "Marist Lane, Karen",
    city: "Nairobi",
    country: "Kenya",
    phones: ["+254 722 259 148", "+254 723 773 634"],
    email: "info@edithnyenzefoundation.org",
  },
  socials: [
    {
      platform: "facebook",
      label: "Edith Nyenze Foundation on Facebook",
      url: "https://www.facebook.com/people/Edith-Nyenze-Foundation/61571962697490/",
    },
    {
      platform: "linkedin",
      label: "Edith Nyenze Foundation on LinkedIn",
      url: "https://www.linkedin.com/company/edith-nyenze-foundation/",
    },
  ],
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "focus-skills",
    slug: "skills-and-capacity-building",
    order: 1,
    title: "Skills & Capacity Building",
    summary:
      "Empower marginalized groups with vocational training, life skills, and financial literacy to enhance employability and economic independence.",
    iconName: "graduation-cap",
    targetGroups: ["women", "youth", "persons-with-disabilities"],
  },
  {
    id: "focus-advocacy",
    slug: "advocacy-and-awareness",
    order: 2,
    title: "Advocacy & Awareness",
    summary:
      "Promote the rights and inclusion of persons with disabilities and other underserved populations through community engagement and partnerships with key stakeholders.",
    iconName: "megaphone",
    targetGroups: ["persons-with-disabilities", "vulnerable-communities"],
  },
  {
    id: "focus-interventions",
    slug: "community-based-interventions",
    order: 3,
    title: "Community-Based Interventions",
    summary:
      "Facilitate access to essential services—such as healthcare, education, and mobility aids—to improve the quality of life for vulnerable groups.",
    iconName: "heart-handshake",
    targetGroups: ["persons-with-disabilities", "vulnerable-communities"],
  },
  {
    id: "focus-microfinance",
    slug: "microfinance-and-entrepreneurship",
    order: 4,
    title: "Microfinance & Entrepreneurship Support",
    summary:
      "Provide seed funding, mentorship, and business development services to enable underprivileged individuals to create sustainable livelihoods.",
    iconName: "sprout",
    targetGroups: ["women", "youth", "vulnerable-communities"],
  },
];

export const PARTNERS: Partner[] = [
  {
    id: "partner-hope-mobility",
    name: "Hope Mobility",
    slug: "hope-mobility",
    role: "Mobility Aids & Wheelchair Distribution Partner",
  },
  {
    id: "partner-ncpwd",
    name: "National Council for Persons with Disabilities (NCPWD)",
    slug: "ncpwd",
    role: "Disability Inclusion & Mobility Program Partner",
  },
];