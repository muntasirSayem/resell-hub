import HeroSection from "@/components/HeroSection";
import PopularCategories from "@/components/PopularCategories";
import SuccessStories from "@/components/SuccessStories";
import SustainabilityImpact from "@/components/SustainabilityImpact";

export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <PopularCategories></PopularCategories>
      <SustainabilityImpact></SustainabilityImpact>
      <SuccessStories></SuccessStories>
    </div>
  );
}
