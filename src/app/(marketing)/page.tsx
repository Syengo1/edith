// src/app/(marketing)/page.tsx
import { FlagshipSpotlightSection } from "@/components/sections/home/FlagshipSpotlightSection";
import { FocusAreasSection } from "@/components/sections/home/FocusAreasSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ImpactMetricsBand } from "@/components/sections/home/ImpactMetricsBand";
import { LatestNewsAndCtaSection } from "@/components/sections/home/LatestNewsAndCtaSection";
import { ProgramsOverviewSection } from "@/components/sections/home/ProgramsOverviewSection";
import { foundationRepository } from "@/lib/repositories";

export default async function HomePage() {
  const [
    organization,
    focusAreas,
    programs,
    partners,
    metrics,
    articles,
    donationContent,
  ] = await Promise.all([
    foundationRepository.getOrganization(),
    foundationRepository.getFocusAreas(),
    foundationRepository.getPrograms(),
    foundationRepository.getPartners(),
    foundationRepository.getFeaturedMetrics(),
    foundationRepository.getNewsArticles(),
    foundationRepository.getDonationContent(),
  ]);

  const flagshipProgram = programs.find(
    (program) => program.category === "flagship-project"
  );

  const mpesaChannel = donationContent.channels.find(
    (channel) => channel.type === "mpesa-paybill"
  );

  return (
    <>
      <HeroSection
        organization={organization}
        flagshipProgram={flagshipProgram}
      />

      <ImpactMetricsBand metrics={metrics} />

      <FocusAreasSection focusAreas={focusAreas} />

      {flagshipProgram && (
        <FlagshipSpotlightSection
          program={flagshipProgram}
          partners={partners}
        />
      )}

      <ProgramsOverviewSection programs={programs} />

      <LatestNewsAndCtaSection
        articles={articles}
        mpesaChannel={mpesaChannel}
      />
    </>
  );
}