import AthleteLab from "./components/AthleteLab";
import { pageMetadata } from "./lib/seo";

export const metadata = pageMetadata(
  "Youth Sports Training & Mini Soccer in Pembroke, MA | The Athlete Lab",
  "Mini Soccer ages 3–5, Intro to Speed & Agility ages 5–8, and youth strength, speed and agility for ages 9–18. Train for every sport at City Arena in Pembroke, MA.",
  "/",
);

export default function Home() {
  return <AthleteLab />;
}
