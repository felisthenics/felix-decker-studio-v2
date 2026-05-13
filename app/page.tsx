import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ProblemSection } from "@/components/problem-section"
import { ServicesSection } from "@/components/services-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ReferencesSection } from "@/components/references-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <ProblemSection />
      <ServicesSection />
      <HowItWorksSection />
      <ReferencesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
