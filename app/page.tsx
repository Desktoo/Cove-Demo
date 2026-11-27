import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomDock } from "@/components/layout/MobileBottomDock";
import { Footer } from "@/components/layout/Footer";
import { WarmAmbientBackdrop } from "@/components/motion/WarmAmbientBackdrop";
import { OverlapLayer } from "@/components/motion/OverlappingStack";
import { HeroSection } from "@/components/sections/HeroSection";
import { WarmStorySection } from "@/components/sections/WarmStorySection";
import { BestsellersSection } from "@/components/sections/BestsellersSection";
import { SpacesAmenitiesSection } from "@/components/sections/SpacesAmenitiesSection";
import { RouteSection } from "@/components/sections/RouteSection";
import { SocialVibeSection } from "@/components/sections/SocialVibeSection";
import { OrderTrayDrawer } from "@/components/modals/OrderTrayDrawer";

export default function HomePage() {
  return (
    <div className="cove-grain relative flex min-h-screen flex-col overflow-x-clip">
      <WarmAmbientBackdrop />
      <Navbar />
      <main className="relative flex-1">
        <OverlapLayer zIndex={10} isFirst surfaceClassName="bg-[#120d0a]">
          <HeroSection />
        </OverlapLayer>

        <OverlapLayer zIndex={20} surfaceClassName="bg-bg cove-grain">
          <WarmStorySection />
        </OverlapLayer>

        <OverlapLayer zIndex={30} surfaceClassName="bg-surface cove-grain">
          <BestsellersSection />
        </OverlapLayer>

        <OverlapLayer zIndex={40} surfaceClassName="bg-bg cove-grain">
          <SpacesAmenitiesSection />
        </OverlapLayer>

        <OverlapLayer zIndex={50} surfaceClassName="bg-surface cove-grain">
          <RouteSection />
        </OverlapLayer>

        <OverlapLayer zIndex={60} surfaceClassName="bg-bg cove-grain">
          <SocialVibeSection />
          <Footer />
        </OverlapLayer>
      </main>
      <MobileBottomDock />
      <OrderTrayDrawer />
    </div>
  );
}
