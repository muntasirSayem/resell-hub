import HeroSection from "@/components/HeroSection";
import PopularCategories from "@/components/PopularCategories";
import SuccessStories from "@/components/SuccessStories";
import SustainabilityImpact from "@/components/SustainabilityImpact";
import FeaturedProducts from "@/components/FeaturedProducts";
import MarketplaceStatistics from "@/components/MarketplaceStatistics";
import TrustedSellers from "@/components/TrustedSellers";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedProducts />
      <PopularCategories />
      <SustainabilityImpact />
      <MarketplaceStatistics />
      <TrustedSellers />
      <SuccessStories />
    </div>
  );
}
