import HeroSection from '@/components/HeroSection';
import MarqueeScroll from '@/components/MarqueeScroll';
import ValueProposition from '@/components/ValueProposition';
import SuccessStory from '@/components/SuccessStory';
import FanInteraction from '@/components/FanInteraction';
import ValuationCheck from '@/components/ValuationCheck';
import RevenueCalculator from '@/components/RevenueCalculator';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

/**
 * Home Page
 * Design: Cyberpunk Minimalism
 * - Full-page landing page with multiple sections
 * - Smooth scroll animations
 * - High-conversion CTA buttons
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1">
        <HeroSection />
        <MarqueeScroll />
        <ValueProposition />
        <SuccessStory />
        <FanInteraction />
        <ValuationCheck />
        <HowItWorks />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
