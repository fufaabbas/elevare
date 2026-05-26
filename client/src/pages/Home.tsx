import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import MethodologySection from '@/components/MethodologySection';
import PortfolioSection from '@/components/PortfolioSection';
import ElevareMethodSection from '@/components/ElevareMethodSection';
import EbooksSection from '@/components/EbooksSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

/**
 * Home Page
 * Design: Elevação Moderna Orgânica
 * - Complete professional website for Fufa Abbas
 * - All sections integrated with smooth scrolling
 * - Responsive design
 */

export default function Home() {
  // Asset URLs from CDN
  const logoUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/Logo-Elevare_aef16607.png';
  const heroImageUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/DSC00615-138(1)_15814e61.jpeg';
  const aboutImageUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/DSC00876-204(2)_360cd4e9.jpeg';
  const methodologyImageUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/DSC00554-116(1)_d262ef1a.jpeg';

  const email = 'fufaabbas@hotmail.com';

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header logoUrl={logoUrl} />

      {/* Main Content */}
      <main className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection heroImageUrl={heroImageUrl} />

        {/* About Section */}
        <AboutSection aboutImageUrl={aboutImageUrl} />

        {/* Elevare Method Section */}
        <ElevareMethodSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Methodology Section */}
        <MethodologySection methodologyImageUrl={methodologyImageUrl} />

        {/* Portfolio Section */}
        <PortfolioSection />

        {/* Ebooks Section */}
        <EbooksSection />

        {/* FAQ Section */}
        <FaqSection />

        {/* Contact Section */}
        <ContactSection email={email} />
      </main>

      {/* Footer */}
      <Footer logoUrl={logoUrl} />
    </div>
  );
}
