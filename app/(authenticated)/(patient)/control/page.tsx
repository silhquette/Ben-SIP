import ControlClient from "./control-client";
import { requireCompletedScreening } from "../layout";

export default async function ControlPage() {
  await requireCompletedScreening();
  return <ControlClient />;
}
