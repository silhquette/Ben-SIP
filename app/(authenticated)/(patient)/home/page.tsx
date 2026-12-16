import HomeClient from "./home-client";
import { requireCompletedScreening } from "../layout";

export default async function HomePage() {
  await requireCompletedScreening();
  return <HomeClient />;
}
