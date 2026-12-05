import Image from "next/image";
import { useSyncExternalStore } from "react";
import styles from "./HolidayPromotions.module.css";

const saleEndsAt = Date.parse("2026-12-26T00:00:00-05:00");
const clinicEndsAt = Date.parse("2026-12-29T13:00:00-05:00");

function holidayStatus() {
  const now = Date.now();
  return now < saleEndsAt ? "both" : now < clinicEndsAt ? "clinic" : "ended";
}

function subscribeToHolidayDates(onChange: () => void) {
  // Refresh after sleep/backgrounding too; do not leave an expired offer visible.
  const timer = window.setInterval(onChange, 60_000);
  window.addEventListener("focus", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
  };
}

export function useHolidayStatus() {
  return useSyncExternalStore(subscribeToHolidayDates, holidayStatus, () => "both");
}

export default function HolidayPromotions({ saleActive }: { saleActive: boolean }) {
  return (
    <section id="holiday-training" className={styles.section} aria-labelledby="holiday-heading">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The Athlete Lab · City Arena, Pembroke</p>
        <h2 id="holiday-heading" className={styles.heading}>Give them a stronger start.</h2>
        <p className={styles.intro}>{saleActive ? "Christmas training deals and a free winter break clinic" : "A free winter break clinic"} to build speed, agility, strength and confidence. For athletes in every sport.</p>
        <div className={styles.highlights}>
          {saleActive && <a href="#christmas-sale-heading"><span>Christmas Training Sale · Ends Dec 25</span><strong>5 sessions $90 · 10 sessions $175</strong><span>New &amp; existing members · Sessions never expire →</span></a>}
          <a href="#free-clinic-heading"><span>Free Winter Break Clinic · Dec 29</span><strong>10 AM, 11 AM or noon</strong><span>Ages 5–8 &amp; 9–18 · See times and register →</span></a>
        </div>
        <div className={`${styles.grid} ${!saleActive ? styles.single : ""}`}>
          {saleActive && (
          <article className={styles.card} aria-labelledby="christmas-sale-heading">
            <Image className={styles.flyer} src="/promotions/christmas-training-sale-2026.png" alt="The Athlete Lab Christmas Training Sale flyer" width={1145} height={1374} sizes="(max-width: 760px) 100vw, 50vw" loading="eager" />
            <div className={styles.content}>
              <p className={styles.label}>Sale ends December 25, 2026</p>
              <h3 id="christmas-sale-heading">Christmas Training Sale</h3>
              <div className={styles.prices}>
                <p><strong>5 sessions · $90</strong><span>Regularly $100</span></p>
                <p><strong>10 sessions · $175</strong><span>Regularly $200</span></p>
              </div>
              <p>For new and existing members. Sessions never expire.</p>
              <p>Intro to Speed &amp; Agility (ages 5–8) and Youth Sports Performance (ages 9–18).</p>
              <p className={styles.location}>City Arena · 708 Washington Street, Pembroke, MA</p>
              <p>Sale price is applied automatically at checkout.</p>
              <div className={styles.actions}>
                <a href="/buy/christmas-5-sessions">Buy 5 Sessions — $90</a>
                <a href="/buy/christmas-10-sessions">Buy 10 Sessions — $175</a>
              </div>
            </div>
          </article>
          )}
          <article className={styles.card} aria-labelledby="free-clinic-heading">
            <Image className={styles.flyer} src="/promotions/free-winter-break-clinic-2026.png" alt="Free Winter Break Athletic Performance Clinic at City Arena on December 29" width={1145} height={1374} sizes="(max-width: 760px) 100vw, 50vw" loading="eager" />
            <div className={styles.content}>
              <p className={styles.label}>Tuesday, December 29, 2026</p>
              <h3 id="free-clinic-heading">Free Winter Break Clinic</h3>
              <ul className={styles.sessions}>
                <li><strong>10–11 AM · Ages 5–8</strong><span>Intro to Speed &amp; Agility</span></li>
                <li><strong>11 AM–12 PM or 12–1 PM · Ages 9–18</strong><span>Youth Sports Performance</span></li>
              </ul>
              <p>Free for new athletes. Existing members attend free when they bring a new athlete.</p>
              <p className={styles.location}>City Arena · 708 Washington Street, Pembroke, MA</p>
              <p className={styles.required}>Limited spots. Registration required.</p>
              <div className={styles.actions}>
                <a href="https://bookings.theathletelab.net/booking-calendar/free-winter-break-clinic-ages-5-8">Register: Ages 5–8</a>
                <a href="https://bookings.theathletelab.net/booking-calendar/free-winter-break-clinic-ages-9-18">Register: Ages 9–18</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
