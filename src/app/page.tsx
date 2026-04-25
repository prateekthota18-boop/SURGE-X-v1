import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FlavorSection from "@/components/FlavorSection";
import EnergySection from "@/components/EnergySection";
import OrderSection from "@/components/OrderSection";
import Footer from "@/components/Footer";
import { FLAVORS } from "@/lib/constants";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <HeroSection />

      <div id="flavors">
        {FLAVORS.map((flavor, index) => (
          <FlavorSection
            key={flavor.id}
            flavor={flavor}
            index={index}
            isReversed={index % 2 !== 0}
          />
        ))}
      </div>

      <EnergySection />
      <OrderSection />
      <Footer />
    </main>
  );
}
