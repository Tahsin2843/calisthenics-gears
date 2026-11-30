import AnnouncementBar from './AnnouncementBar';
import HeroSection from './HeroSection';
import TrustStrip from './TrustStrip';
import ProductsSection from './ProductsSection';
import KitsSection from './KitsSection';
import WhyTrainAtHome from './WhyTrainAtHome';
import ChallengeBanner from './ChallengeBanner';
import ReviewsSection from './ReviewsSection';
import ReelsSection from './ReelsSection';

export default function ForgeNationStore() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#131313] text-[#e5e2e1]">
      <main className="flex-1 flex flex-col w-full pt-14 pb-20 lg:pb-0">
        <AnnouncementBar />
        <HeroSection />
        <TrustStrip />
        <ProductsSection />
        <KitsSection />
        <WhyTrainAtHome />
        <ChallengeBanner />
        <ReviewsSection />
        <ReelsSection />

        {/* Next: FAQ, Final CTA, Footer */}
      </main>
    </div>
  );
}
