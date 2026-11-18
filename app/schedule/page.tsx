import { pageMetadata } from "../lib/seo";
import FullSchedulePage from "./FullSchedulePage";

export const metadata = pageMetadata(
  "Weekly Schedule | The Athlete Lab | Pembroke, MA",
    "View The Athlete Lab training schedule in Pembroke, MA. Mini Soccer eight-week sessions start November 23 and 25, 2026, at City Arena, with $25 drop-ins also available. Intro to Speed & Agility and Youth Sports Performance run Monday through Thursday.",
  "/schedule",
);

export default function SchedulePage() {
  return <FullSchedulePage />;
}
