import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CareersHero } from "@/components/careers/careers-hero";
import { OpenPositions } from "@/components/careers/open-positions";
import { LifeAtFirm } from "@/components/careers/life-at-firm";
import { Benefits } from "@/components/careers/benefits";

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <CareersHero />
        <OpenPositions />
        <LifeAtFirm />
        <Benefits />
      </main>
    </div>
  );
}
