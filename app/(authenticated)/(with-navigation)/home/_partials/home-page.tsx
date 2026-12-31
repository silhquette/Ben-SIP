import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import HomeSectionActivities from "./home-section-activities";
import HomeSectionMitosFakta from "@/components/home/home-section-mitosfakta";
import HomeBanner from "@/components/home/home-banner";
import HomeCTA from "@/components/home/home-cta";
import HomeSectionVideos from "@/components/home/home-section-videos";
import HomeSectionArticles from "@/components/home/home-section-articles";
import { HomeMotionConfig } from "@/components/home/home-motion";

export default function HomePage({
  controls,
  userName,
  riskSummary,
  canViewControl,
  canViewMedicine,
}: {
  controls: PatientControl[];
  userName: string;
  riskSummary: string;
  canViewControl: boolean;
  canViewMedicine: boolean;
}) {
  return (
    <HomeMotionConfig>
      <main className="flex-1">

        {/* Home Banner */}
        <HomeBanner
          userName={userName}
          riskSummary={riskSummary}
          canViewControl={canViewControl}
          canViewMedicine={canViewMedicine}
        />

        {/* Conditional Render for Activity Section */}
        {
          (canViewControl || canViewMedicine) && (
            <HomeSectionActivities
              controls={controls}
              canViewControl={canViewControl}
              canViewMedicine={canViewMedicine}
            />
          )
        }

        {/* Mitos dan Fakta Section */}
        <HomeSectionMitosFakta />

        {/* Home Articles Section */}
        <HomeSectionArticles />

        {/* Home Video Section */}
        <HomeSectionVideos />

        {/* Home Footer CTA Banner */}
        <HomeCTA />
      </main>
    </HomeMotionConfig>
  );
}
