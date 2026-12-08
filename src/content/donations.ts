// src/content/donations.ts
import type { DonationPageContent } from "@/types/domain";

export const DONATION_CONTENT: DonationPageContent = {
  headline: "Bridge the Gap Between Vulnerability and Opportunity",
  introParagraphs: [
    "At the Edith Nyenze Foundation, we believe that empowerment is the key to sustainable development. Since our inception in 2021, we have been dedicated to uplifting marginalized communities—women, youth, persons with disabilities, and other vulnerable groups—ensuring they have the resources and opportunities to thrive.",
    "Your donation is more than just a contribution; it is a lifeline for those facing systemic barriers to progress. With your support, we can continue to advocate, build capacity, and provide essential resources so every individual has the chance to realize their full potential.",
  ],
  closingCallout:
    "Together, we can bridge the gap between vulnerability and opportunity. Thank you for your generosity.",
  channels: [
    {
      type: "mpesa-paybill",
      id: "channel-mpesa-paybill",
      label: "M-PESA Paybill",
      businessNumber: "400200",
      accountNumber: "01100417905001",
      recipientName: "EDITH NYENZE FOUNDATION",
      currency: "KES",
      steps: [
        "Open M-PESA on your phone (SIM Toolkit or M-PESA App).",
        "Select Lipa na M-PESA, then choose Pay Bill.",
        "Enter Business Number: 400200.",
        "Enter Account Number: 01100417905001.",
        "Enter the amount you wish to donate.",
        "Enter your M-PESA PIN and send.",
        'Confirm the recipient name reads "EDITH NYENZE FOUNDATION", then proceed. You will receive an SMS confirmation.',
      ],
      active: true,
    },
  ],
  // Illustrative giving tiers — confirm exact KES figures and allocations with the foundation before launch.
  impactTiers: [
    {
      id: "tier-learning-kit",
      amount: 2500,
      currency: "KES",
      title: "Learning & Skills Support",
      description:
        "Helps provide educational materials and training supplies for a marginalized youth or adult learner.",
    },
    {
      id: "tier-advocacy-outreach",
      amount: 10000,
      currency: "KES",
      title: "Community Inclusion Outreach",
      description:
        "Supports community baseline surveys, caregiver engagement, and disability inclusion workshops.",
      highlighted: true,
    },
    {
      id: "tier-mobility-support",
      amount: 25000,
      currency: "KES",
      title: "Mobility & Livelihood Catalyst",
      description:
        "Contributes toward assistive mobility devices, last-mile distribution, or micro-enterprise seed support.",
    },
  ],
};