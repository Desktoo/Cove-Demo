import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomDock } from "@/components/layout/MobileBottomDock";
import { Footer } from "@/components/layout/Footer";
import { WarmAmbientBackdrop } from "@/components/motion/WarmAmbientBackdrop";
import { MenuSection } from "@/components/sections/MenuSection";
import { OrderTrayDrawer } from "@/components/modals/OrderTrayDrawer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore The Cove Alwar's 100% pure-veg menu — iced cold brews, thick shakes, wood-fired pizzas, creamy pastas, quick bites, and desserts.",
};

export default function MenuPage() {
  return (
    <div className="cove-grain relative flex min-h-screen flex-col overflow-x-clip">
      <WarmAmbientBackdrop />
      <Navbar />
      <main className="flex-1">
        <MenuSection />
      </main>
      <Footer />
      <MobileBottomDock />
      <OrderTrayDrawer />
    </div>
  );
}
