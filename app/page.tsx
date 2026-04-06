import { HeroSection } from '@/components/home/HeroSection';
import { TrustBar } from '@/components/home/TrustBar';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { ResellerCTA } from '@/components/home/ResellerCTA';
import { Testimonials } from '@/components/home/Testimonials';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustBar />
      <FeaturedCollections />
      <ResellerCTA />
      <Testimonials />
    </div>
  );
}
