import Navbar from '@/components/public/Navbar'
import HeroSection from '@/components/public/HeroSection'
import SocialProofBar from '@/components/public/SocialProofBar'
import ServicesSection from '@/components/public/ServicesSection'
import AboutSection from '@/components/public/AboutSection'
import PortfolioSection from '@/components/public/PortfolioSection'
import TestimonialsSection from '@/components/public/TestimonialsSection'
import GardenCenterSection from '@/components/public/GardenCenterSection'
import ServiceAreasSection from '@/components/public/ServiceAreasSection'
import CtaBanner from '@/components/public/CtaBanner'
import ContactSection from '@/components/public/ContactSection'
import Footer from '@/components/public/Footer'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SocialProofBar />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <TestimonialsSection />
      <GardenCenterSection />
      <ServiceAreasSection />
      <CtaBanner />
      <ContactSection />
      <Footer />
    </main>
  )
}
