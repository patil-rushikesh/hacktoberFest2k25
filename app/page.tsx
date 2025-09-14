import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { EventInfo } from "@/components/event-info"
import { DigitalBadges } from "@/components/digital-badges"
import { Testimonials } from "@/components/testimonials"
import { Sponsors } from "@/components/sponsors"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <EventInfo />
        <DigitalBadges />
        <Testimonials />
        <Sponsors />
      </main>
      <Footer />
    </div>
  )
}
