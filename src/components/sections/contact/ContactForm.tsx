// src/components/sections/contact/ContactForm.tsx
"use client";

import { useState, type FormEvent } from "react";
import { Copy, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  contactSubmissionSchema,
  INQUIRY_TYPE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validation/contact";
import type { InquiryType } from "@/types/domain";

interface ContactFormProps {
  recipientEmail: string;
}

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  inquiryType: "general",
  message: "",
};

function buildFormattedMessage(values: ContactFormValues): {
  subject: string;
  body: string;
} {
  const topicLabel =
    INQUIRY_TYPE_OPTIONS.find((item) => item.value === values.inquiryType)
      ?.label ?? "Website Inquiry";

  const lines = [
    `Topic: ${topicLabel}`,
    `Name: ${values.fullName}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : null,
    values.organization ? `Organization: ${values.organization}` : null,
    "",
    "Message:",
    values.message,
  ].filter((line): line is string => line !== null);

  return {
    subject: `[ENF Website] ${topicLabel} — ${values.fullName}`,
    body: lines.join("\n"),
  };
}

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): ContactFormValues | null => {
    const parsed = contactSubmissionSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      toast.error("Please check the highlighted fields before continuing.");
      return null;
    }

    setErrors({});
    return parsed.data;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validData = validate();
    if (!validData) return;

    const { subject, body } = buildFormattedMessage(validData);
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    toast.success("Email draft prepared", {
      description: `Opening your email client addressed to ${recipientEmail}.`,
    });
  };

  const handleCopyDraft = async () => {
    const validData = validate();
    if (!validData) return;

    const { subject, body } = buildFormattedMessage(validData);
    const fullText = `To: ${recipientEmail}\nSubject: ${subject}\n\n${body}`;

    try {
      await navigator.clipboard.writeText(fullText);
      toast.success("Inquiry copied to clipboard", {
        description: `Paste it into any email app and send to ${recipientEmail}.`,
      });
    } catch {
      toast.error("Could not access clipboard. Please use the email button.");
    }
  };

  return (
    <Card className="border-border/85 shadow-sm">
      <CardHeader>
        <CardTitle className="font-display text-2xl text-brand-navy">
          Send Us a Message
        </CardTitle>
        <CardDescription>
          Fill out the details below to compose a structured inquiry addressed
          directly to{" "}
          <span className="font-medium text-foreground">{recipientEmail}</span>.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-fullName">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="contact-fullName"
                name="fullName"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                placeholder="Jane Wanjiku"
              />
              {errors.fullName && (
                <p className="text-xs text-destructive">{errors.fullName}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-email">
                Email Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.org"
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-phone">Phone Number (Optional)</Label>
              <Input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+254 7XX XXX XXX"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-organization">
                Organization (Optional)
              </Label>
              <Input
                id="contact-organization"
                name="organization"
                autoComplete="organization"
                value={values.organization}
                onChange={(e) => updateField("organization", e.target.value)}
                placeholder="School, NGO, or Company"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-inquiryType">Inquiry Topic</Label>
            <select
              id="contact-inquiryType"
              name="inquiryType"
              value={values.inquiryType}
              onChange={(e) =>
                updateField("inquiryType", e.target.value as InquiryType)
              }
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {INQUIRY_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message">
              Message <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(e) => updateField("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              placeholder="Tell us about your inquiry, partnership idea, or community referral..."
            />
            {errors.message && (
              <p className="text-xs text-destructive">{errors.message}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="submit"
              size="lg"
              className="gap-2 rounded-full bg-brand-cerulean px-6 font-semibold text-white hover:bg-brand-cerulean/90"
            >
              <Send className="size-4" aria-hidden="true" />
              Open in Email App
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleCopyDraft}
              className="gap-2 rounded-full"
            >
              <Copy className="size-4" aria-hidden="true" />
              Copy Formatted Message
            </Button>
          </div>

          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            Direct email delivery ensures your message reaches our Karen office
            without third-party tracking.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}