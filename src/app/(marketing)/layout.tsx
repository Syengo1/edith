// src/app/(marketing)/layout.tsx
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { foundationRepository } from "@/lib/repositories";

export default async function MarketingLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const [organization, donationContent] = await Promise.all([
    foundationRepository.getOrganization(),
    foundationRepository.getDonationContent(),
  ]);

  const mpesaChannel = donationContent.channels.find(
    (channel) => channel.type === "mpesa-paybill"
  );

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <SiteHeader organizationName={organization.name} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter organization={organization} mpesaChannel={mpesaChannel} />
    </div>
  );
}