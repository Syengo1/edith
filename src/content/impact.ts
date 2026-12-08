// src/content/impact.ts
import type {
  AssessmentFramework,
  ImpactMetric,
  ImpactOutcome,
  Testimonial,
} from "@/types/domain";

export const FEATURED_METRICS: ImpactMetric[] = [
  {
    id: "home-metric-founded",
    label: "Serving Communities Since",
    value: 2021,
    context: "Founded and incorporated in Kenya to uplift marginalized populations.",
    featuredOnHome: true,
  },
  {
    id: "home-metric-mobility-secured",
    label: "Mobility Aids Secured",
    value: 300,
    suffix: "+",
    unit: "Assistive Devices",
    year: 2025,
    context:
      "Wheelchairs, walking frames, and assistive devices secured with Hope Mobility and NCPWD.",
    featuredOnHome: true,
  },
  {
    id: "home-metric-prior-reached",
    label: "Prior Phase Beneficiaries",
    value: 221,
    unit: "Individuals Reached",
    year: 2024,
    context:
      "Persons with mobility challenges reached during the preceding distribution initiative.",
    featuredOnHome: true,
  },
  {
    id: "home-metric-focus-areas",
    label: "Core Focus Areas",
    value: 4,
    unit: "Strategic Pillars",
    context:
      "Skills building, advocacy, community interventions, and entrepreneurship support.",
    featuredOnHome: true,
  },
];

export const CORE_IMPACT_OUTCOMES: ImpactOutcome[] = [
  {
    id: "impact-enhanced-mobility",
    title: "Enhanced Mobility",
    description:
      "Beneficiaries gain reliable personal mobility, unlocking active participation in community life and local economic activities.",
    category: "mobility",
  },
  {
    id: "impact-quality-of-life",
    title: "Improved Quality of Life",
    description:
      "Access to assistive devices strengthens access to essential services while reducing day-to-day dependency on caregivers.",
    category: "quality-of-life",
  },
  {
    id: "impact-economic-empowerment",
    title: "Economic Empowerment",
    description:
      "Greater independence creates practical pathways into entrepreneurship and employment, helping families break the cycle of poverty.",
    category: "economic",
  },
  {
    id: "impact-social-inclusion",
    title: "Social Inclusion",
    description:
      "Removing physical and systemic barriers improves access to education, healthcare, and civic participation.",
    category: "social-inclusion",
  },
];

export const IMPACT_ASSESSMENT_FRAMEWORK: AssessmentFramework = {
  title: "Impact Assessment Framework",
  summary:
    "We track measurable change using baseline and end-line surveys across beneficiary households to evaluate mobility, service access, and economic outcomes.",
  methodology: [
    "Pre-intervention baseline surveys to map household needs accurately",
    "Partner-verified delivery and community follow-up",
    "Post-intervention end-line assessments quantifying lived impact",
  ],
  trackedIndicators: [
    "Improved household income generation",
    "Expanded access to education and healthcare",
    "Measurable gains in personal mobility and independence",
  ],
};

/**
 * Populate with verified beneficiary quotes approved by the foundation.
 * Keeping this empty avoids shipping unverified placeholder quotes.
 */
export const TESTIMONIALS: Testimonial[] = [];