import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { OwnerSpotlight } from "@/components/about/owner-spotlight";
import { MissionValues } from "@/components/about/mission-values";
import { TeamGrid } from "@/components/about/team-grid";
import { WorkCulture } from "@/components/about/work-culture";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <OwnerSpotlight />
        <MissionValues />
        <TeamGrid />
        <WorkCulture />
      </main>
    </div>
  );
}
