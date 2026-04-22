import { HeroSection } from "@/components/hero-section"
import { NowSection } from "@/components/now-section"
import { ProjectsSection } from "@/components/projects-section"
import { FAQSection } from "@/components/faq-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <NowSection />
      <ProjectsSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
