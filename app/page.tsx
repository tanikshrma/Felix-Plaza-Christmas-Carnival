import HeroSection from '@/components/HeroSection';
import RegistrationSection from '@/components/RegistrationSection';
import FestiveFindsCarousel from '@/components/FestiveFindsCarousel';
import PromotionalBanner from '@/components/PromotionalBanner';
import DestinationFooter from '@/components/DestinationFooter';
import { SnowfallOverlay } from '@/components/FestiveArtwork';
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
      {/* Gentle Warm Center Glow & Edge Vignette Preserving Knit Texture Detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 85% 55% at 50% 14%, rgba(242, 224, 190, 0.09) 0%, rgba(232, 206, 164, 0.04) 48%, transparent 100%), radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(42, 2, 4, 0.28) 100%)',
        }}
      />
      <SnowfallOverlay />
      <main className="relative z-10">
        <HeroSection />
        <RegistrationSection />
        <FestiveFindsCarousel />
        <PromotionalBanner />
      </main>
      <DestinationFooter />
    </div>
  );
}
