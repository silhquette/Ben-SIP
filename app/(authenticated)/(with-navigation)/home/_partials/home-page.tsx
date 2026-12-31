import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import HomeSectionActivities from "./home-section-activities";
import HomeSectionMitosFakta from "./home-section-mitosfakta";
import HomeBanner from "./home-banner";
import HomeCTA from "./home-cta";
import HomeSectionVideos from "./home-section-videos";
import HomeSectionArticles from "./home-section-articles";
import { HomeMotionConfig } from "./home-motion";

export default function HomePage({
  controls,
  canViewControl,
  canViewMedicine,
}: {
  controls: PatientControl[];
  canViewControl: boolean;
  canViewMedicine: boolean;
}) {
  return (
    <HomeMotionConfig>
      <main className="flex-1">

        {/* Home Banner */}
        <HomeBanner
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
