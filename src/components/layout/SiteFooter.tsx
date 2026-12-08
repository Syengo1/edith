// src/components/layout/SiteFooter.tsx
import { cacheLife } from "next/cache";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Separator } from "@/components/ui/separator";
import type { MpesaPaybillChannel, OrganizationProfile } from "@/types/domain";

interface SiteFooterProps {
  organization: OrganizationProfile;
  mpesaChannel?: MpesaPaybillChannel;
}

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const EXPLORE_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Our Programs" },
  { href: "/programs/wheelchair-donation-project", label: "Wheelchair Project" },
  { href: "/impact", label: "Impact & Assessment" },
  { href: "/news", label: "News & Updates" },
  { href: "/contact", label: "Contact Us" },
] as const;

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
      </svg>
    );
  }

  if (platform === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4"
        aria-hidden="true"
      >
        <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.3c-1.1 0-1.9.8-1.9 1.9 0 1 .8 1.9 1.9 1.9s1.9-.8 1.9-1.9c0-1.1-.8-1.9-1.9-1.9zM20.4 13c0-3.2-1.7-4.7-4-4.7-1.8 0-2.7 1-3.1 1.7V8.5H10c0 .9 0 10.5 0 10.5h3.3v-5.9c0-.3 0-.6.1-.9.3-.6.9-1.3 1.9-1.3 1.3 0 1.9 1 1.9 2.5V19h3.3v-6z" />
      </svg>
    );
  }

  return null;
}

export async function SiteFooter({
  organization,
  mpesaChannel,
}: SiteFooterProps) {
  const currentYear = await getCurrentYear();

  return (
    <footer className="relative bg-brand-navy text-white">
      {/* Subtle brand color ribbon derived from the logo */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-brand-cerulean via-brand-green to-brand-gold"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Mission Column */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo
              name={organization.name}
              size="md"
              surface="dark"
            />
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              {organization.mission}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {organization.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors hover:border-brand-cerulean hover:bg-brand-cerulean hover:text-white"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand-cerulean"
                  aria-hidden="true"
                />
                <span>
                  {organization.contact.addressLine}, {organization.contact.city},{" "}
                  {organization.contact.country}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-brand-cerulean"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {organization.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="transition-colors hover:text-white"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-brand-cerulean"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${organization.contact.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {organization.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Support Column */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/12 bg-white/5 p-5">
              <h2 className="font-display text-base font-semibold text-white">
                Support Our Work
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                Help expand mobility aids, vocational skills, and inclusive community programs.
              </p>

              {mpesaChannel && (
                <dl className="mt-4 space-y-1.5 rounded-xl bg-black/25 p-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-white/65">M-PESA Paybill</dt>
                    <dd className="font-mono font-semibold text-brand-gold">
                      {mpesaChannel.businessNumber}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-white/65">Account No.</dt>
                    <dd className="font-mono font-semibold text-white">
                      {mpesaChannel.accountNumber}
                    </dd>
                  </div>
                </dl>
              )}

              <Link
                href="/donate"
                className="mt-4 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-4 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
            >
                Donate via M-PESA
                <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/12" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {organization.legalName}. Established {organization.foundedYear} in{" "}
            {organization.country}. All rights reserved.
          </p>
          <p className="text-white/55">
            Empowering women, youth, and persons with disabilities.
          </p>
        </div>
      </div>
    </footer>
  );
}