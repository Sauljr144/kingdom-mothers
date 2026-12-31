import { CommunitySection } from "@/components/organisms/CommunitySection";
import { HeroSection } from "@/components/organisms/HeroSection";
import { MotherJourney } from "@/components/organisms/MotherJourney";
import { QuoteSection } from "@/components/organisms/QuoteSection";
import { SeminarCarousel } from "@/components/organisms/SeminarCarousel";
import { TopicsSection } from "@/components/organisms/TopicsSection";
import { WelcomeSection } from "@/components/organisms/WelcomeSection";
import { seminars } from "@/data/home";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WelcomeSection />
      <SeminarCarousel seminars={seminars} />
      <MotherJourney />
      <QuoteSection />
      <TopicsSection />
      <CommunitySection />
    </main>
  );
}
