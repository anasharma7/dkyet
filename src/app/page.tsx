import { Dashboard } from "@/components/dashboard/Dashboard";
import { getSeedCanvas } from "@/lib/canvas";

export default function Home() {
  const initial = getSeedCanvas();
  return <Dashboard initial={initial} />;
}
