"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { ArrowRight, Gift } from "lucide-react";
import { miniSoccerTrial, upcomingMiniSoccerTrialDates } from "../lib/data";
import styles from "./MiniSoccerTrial.module.css";

function subscribe(onChange: () => void) {
  const now = Date.now();
  const timers = miniSoccerTrial.dates
    .filter(({ start }) => start > now)
    .map(({ start }) => window.setTimeout(onChange, start - now));
  window.addEventListener("focus", onChange);
  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    window.removeEventListener("focus", onChange);
  };
}

function getDates() {
  return upcomingMiniSoccerTrialDates(Date.now());
}

export default function MiniSoccerTrial() {
  // Keep expired offers out of cached static HTML. Keep the anchor for direct links.
  const dates = useSyncExternalStore(subscribe, getDates, () => "");
  return (
    <div id="free-mini-soccer" className={styles.anchor}>
      {dates && (
        <aside className={styles.trial} aria-label="Mini Soccer Christmas special">
          <div className={styles.header}>
            <div>
              <span className={styles.label}><Gift size={15} aria-hidden="true" /> Christmas special</span>
              <strong className={styles.title}>Free Mini Soccer Trial</strong>
              <span className={styles.ages}>Ages 3–5 · 20 free spots per date</span>
            </div>
            <a className={styles.flyer} href={miniSoccerTrial.flyer} target="_blank" rel="noopener noreferrer">
              <Image src={miniSoccerTrial.flyer} alt="" width={1217} height={1293} sizes="68px" />
              View flyer
            </a>
          </div>
          <div className={styles.when}>
            <strong>{dates}</strong>
            <span>10:30–11:15 AM · City Arena, Pembroke</span>
          </div>
          <div>One free class per new athlete. Members can bring a new friend for free. A parent or guardian must register each visiting child.</div>
          <a className={styles.register} href={miniSoccerTrial.bookingUrl}>
            Register for a free trial <ArrowRight size={17} aria-hidden="true" />
          </a>
        </aside>
      )}
    </div>
  );
}
