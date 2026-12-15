import HeroSection from '@/components/HeroSection';
import RegistrationSection from '@/components/RegistrationSection';
import FestiveFindsCarousel from '@/components/FestiveFindsCarousel';
import PromotionalBanner from '@/components/PromotionalBanner';
import DestinationFooter from '@/components/DestinationFooter';
import { SectionBridge, SnowfallOverlay } from '@/components/FestiveArtwork';
import crimsonKnitTexture from '@/src/assets/images/Deep Crimson Knitted Texture.png';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#6E050A]">
      {/* Authentic Deep Crimson Knitted Texture Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `url("${encodeURI(crimsonKnitTexture.src)}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '520px auto',
          backgroundPosition: 'top center',
          filter: 'brightness(1.32) contrast(1.06)',
        }}
      />
      {/* Continuous Warm Center Glow & Soft Edge Vignette Across All Sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 85% 42% at 50% 12%, rgba(242, 224, 190, 0.09) 0%, rgba(232, 206, 164, 0.04) 48%, transparent 100%), radial-gradient(ellipse 80% 45% at 50% 58%, rgba(242, 224, 190, 0.05) 0%, transparent 75%), radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(42, 2, 4, 0.24) 100%)',
        }}
      />
      <SnowfallOverlay />
      <main className="relative z-10">
        <HeroSection />
        <SectionBridge />
        <RegistrationSection />
        <SectionBridge />
        <FestiveFindsCarousel />
        <SectionBridge />
        <PromotionalBanner />
      </main>
      <SectionBridge />
      <DestinationFooter />
    </div>
  );
}
