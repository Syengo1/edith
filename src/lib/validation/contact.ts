// src/lib/validation/contact.ts
import { z } from "zod";
import type { ContactSubmissionInput, InquiryType } from "@/types/domain";

export const INQUIRY_TYPE_OPTIONS: { value: InquiryType; label: string }[] = [
  { value: "general", label: "General Inquiry" },
  { value: "partnership", label: "Institutional Partnership" },
  { value: "volunteer", label: "Volunteering & Community Support" },
  { value: "mobility-aid-referral", label: "Wheelchair / Mobility Aid Referral" },
  { value: "donation-support", label: "Donation & Receipt Support" },
];

export const contactSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  organization: z
    .string()
    .trim()
    .max(120, "Organization name is too long.")
    .optional()
    .or(z.literal("")),
  inquiryType: z.enum([
    "general",
    "partnership",
    "volunteer",
    "mobility-aid-referral",
    "donation-support",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please include at least 15 characters describing how we can help.")
    .max(2000, "Message must be under 2,000 characters."),
}) satisfies z.ZodType<ContactSubmissionInput>;

export type ContactFormValues = z.infer<typeof contactSubmissionSchema>;