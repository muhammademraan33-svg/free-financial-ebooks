import { EbookShowcase } from "@/components/EbookShowcase";
import { HeroSection } from "@/components/HeroSection";
import { MainHeader } from "@/components/MainHeader";
import { TrustBar } from "@/components/TrustBar";

export default function SubscribePage() {
  return (
    <>
      <MainHeader />
      <main id="main-content">
        <HeroSection />
        <EbookShowcase />
      </main>
      <TrustBar />
    </>
  );
}
