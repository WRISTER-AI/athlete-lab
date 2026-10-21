import type { Metadata } from "next";
import FullSchedulePage from "./FullSchedulePage";

export const metadata: Metadata = {
  title: "Weekly Schedule | The Athlete Lab | Pembroke, MA",
  description:
    "View The Athlete Lab training schedule in Pembroke, MA. Mini Soccer eight-week sessions start November 23 and 25, 2026, at City Arena, with $25 drop-ins also available. Intro to Speed & Agility and Youth Sports Performance run Monday through Thursday.",
};

export default function SchedulePage() {
  return <FullSchedulePage />;
}
