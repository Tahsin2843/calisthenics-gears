import AnnouncementBar from "./home/AnnouncementBar"
import HeroSection from "./home/HeroSection"
import TrustStrip from "./home/TrustStrip"
import ProductsSection from "./home/ProductsSection"
import KitsSection from "./home/KitsSection"
import WhyTrainAtHome from "./home/WhyTrainAtHome"
import ChallengeBanner from "./home/ChallengeBanner"
import ReviewsSection from "./home/ReviewsSection"
import ReelsSection from "./home/ReelsSection"
import FaqSection from "./home/FaqSection"
import FinalCta from "./home/FinalCta"

export default function ForgeNationStore() {
  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-[#131313] text-[#e5e2e1]"
    >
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
        <FaqSection />
        <FinalCta />

        {/* Next: FAQ, Final CTA, Footer */}
      </main>
    </div>
  )
}
