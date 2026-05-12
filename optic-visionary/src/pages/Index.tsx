import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { VideoShowcase } from "@/components/home/VideoShowcase";
import { CategorySection } from "@/components/home/CategorySection";
import { CategoryPromoShowcases } from "@/components/home/CategoryPromoShowcases";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/Reveal";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <Reveal distance={48}>
          <FeaturedProducts />
        </Reveal>
        <Reveal distance={56}>
          <VideoShowcase />
        </Reveal>
        <Reveal distance={48}>
          <CategorySection />
        </Reveal>
        <Reveal distance={48}>
          <CategoryPromoShowcases />
        </Reveal>
        <Reveal distance={48}>
          <FeaturesSection />
        </Reveal>
        <Reveal distance={48}>
          <ReviewsSection />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
