import { CategorySection } from "@/components/CategorySection";
import { CompaniesSection } from "@/components/CompaniesSection";
import { CTABanner } from "@/components/CTABanner";
import { FeaturedJobs } from "@/components/FeaturedJobs";
import HeroSection from "@/components/HeroSection";
import { LatestJobs } from "@/components/LatestJobs";

export default function Home() {
  return (
    <main >
      <HeroSection />
      <CompaniesSection />
      <CategorySection />
      <CTABanner />
      <FeaturedJobs />
      <LatestJobs />
    </main>
  );
}
