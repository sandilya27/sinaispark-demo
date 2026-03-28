import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { WhyUsSection } from "@/components/why-us-section"
import { ServicesSection } from "@/components/services-section"
import { StrategicProcess } from "@/components/strategic-process"
import { FeaturesGrid } from "@/components/features-grid"
import { ReviewsSection } from "@/components/reviews-section"
import { GlobalPresence } from "@/components/global-presence"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <StatsSection />
      <WhyUsSection />
      <ServicesSection />
      <StrategicProcess />
      <FeaturesGrid />
      <ReviewsSection />
      <GlobalPresence />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}
