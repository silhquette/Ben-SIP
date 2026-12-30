import type { PatientControl } from "@/app/(authenticated)/(with-navigation)/control/_data/control-data";
import HomeSectionActivities from "./home-section-activities";
import HomeSectionMitosFakta from "./home-section-mitosfakta";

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
    <>
      <main className="flex-1 px-4 py-8 sm:py-10">

        {
          (canViewControl || canViewMedicine) && (
            <HomeSectionActivities
              controls={controls}
              canViewControl={canViewControl}
              canViewMedicine={canViewMedicine}
            />
          )
        }

        <HomeSectionMitosFakta />
      </main>
    </>
  );
}
