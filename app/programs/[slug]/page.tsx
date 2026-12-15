import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, MapPin } from "lucide-react";
import { assets, programs } from "../../lib/data";
import { programPages, programPath } from "../../lib/program-pages";
import { businessId, pageMetadata, siteUrl } from "../../lib/seo";
import StructuredData from "../../components/StructuredData";
import MiniSoccerTrial from "../../components/MiniSoccerTrial";
import styles from "./program.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return programPages.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = programPages.find((item) => item.slug === slug);
  if (!page) notFound();
  return pageMetadata(`${page.title} | The Athlete Lab`, page.description, `/programs/${slug}`, page.image);
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const page = programPages.find((item) => item.slug === slug);
  const program = programs.find((item) => item.id === page?.id);
  if (!page || !program) notFound();
  const path = programPath(program.id);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${siteUrl}${path}#program`, name: program.name, description: page.description, url: `${siteUrl}${path}`, provider: { "@id": businessId }, areaServed: "Pembroke, Massachusetts", audience: { "@type": "PeopleAudience", name: program.ageGroup } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: program.name, item: `${siteUrl}${path}` },
      ] },
    ],
  };

  return <div className={styles.page} style={{ "--accent": program.color } as CSSProperties}>
    <StructuredData data={schema} />
    <a href="#program-content" className={styles.skip}>Skip to program information</a>
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>THE <span>ATHLETE</span> LAB</Link>
      <nav aria-label="Main navigation"><Link href="/#programs">All programs</Link><Link href="/schedule">Schedule</Link><a href="tel:+16178889854">Contact Francis</a></nav>
    </header>
    <main id="program-content">
      <div className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span><span>{program.name}</span></div>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{program.ageGroup} <span>·</span> {program.id === "mini-soccer" ? "Soccer foundations" : "For every sport"}</p>
          <h1>{program.name}<span>in Pembroke, MA</span></h1>
          <p className={styles.headline}>{page.headline}</p>
          <p className={styles.intro}>{page.intro}</p>
          <a href="#schedule" className={styles.primary}>View times &amp; book <ArrowRight size={18} /></a>
          <p className={styles.location}><MapPin size={16} /> City Arena · Serving South Shore families</p>
        </div>
        <div className={styles.heroMedia}>
          {"video" in page ? <>
            <video src={`${page.video}#t=0.1`} poster={page.image} controls playsInline preload="metadata" aria-label={`Watch ${program.name} in action`} />
            <p className={styles.videoLabel}>See {program.name} in action.</p>
          </> : <>
            {/* Existing approved program imagery; native media matches the homepage. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={page.image} alt={page.imageAlt} fetchPriority="high" />
            <div className={styles.imageLabel}>Move better. Build confidence. Compete.</div>
          </>}
        </div>
      </section>
      <section className={styles.section} aria-labelledby="why-title">
        <p className={styles.eyebrow}>The Athlete Lab difference</p>
        <h2 id="why-title">More purpose behind every session.</h2>
        <div className={styles.benefits}>{page.benefits.map((benefit, index) => <article key={benefit.title}><span className={styles.number}>0{index + 1}</span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div>
      </section>
      <section id="schedule" className={`${styles.section} ${styles.booking}`} aria-labelledby="booking-title">
        <div>
          <p className={styles.eyebrow}>Find your session</p>
          <h2 id="booking-title">Your next step starts here.</h2>
          {program.id === "mini-soccer" && <MiniSoccerTrial />}
          <p className={styles.price}><strong>{program.price}</strong> {program.priceSub}</p>
          {program.priceAlt && <p className={styles.priceAlt}>or {program.priceAlt}</p>}
          <p>{program.priceNote}</p>
          <div className={styles.actions}>
            <a href={program.primaryCtaUrl || program.bookingUrl} className={styles.primary}>{program.primaryCtaLabel || `Book ${program.name}`} <ArrowRight size={17} /></a>
            {program.secondaryLinks?.map((link) => <a key={link.href + link.label} href={link.href} className={styles.secondary}>{link.label}</a>)}
          </div>
          <p className={styles.small}>Choose an available date in the booking calendar. Questions? <a href="tel:+16178889854">Call Francis at 617-888-9854</a>.</p>
        </div>
        <div className={styles.sessions}>
          {program.id === "performance" && <p className={styles.choose}>Choose one of two separate one-hour classes.</p>}
          {program.schedule.map((session) => <article key={session.day + session.time}><h3>{session.day}</h3>{session.dateRange && <p>{session.dateRange}</p>}<strong className={styles.time}>{session.time}</strong><p>{session.location}</p></article>)}
          <Link href="/schedule" className={styles.textLink}>See the full weekly schedule <ArrowRight size={16} /></Link>
        </div>
      </section>
      <section className={`${styles.section} ${styles.coach}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={assets.franPhoto} alt="Francis Mulkern coaching an Athlete Lab class" loading="lazy" />
        <div><p className={styles.eyebrow}>Meet your coach</p><h2>Led by Francis Mulkern.</h2><p>A former Merrimack College athlete with a background in Sports Medicine and Pre-Physical Therapy, Francis brings firsthand competitive experience to youth athletic development.</p><p>{program.id === "mini-soccer" ? "For our youngest athletes, that starts with the foundations: movement, coordination, confidence and enjoying the game." : "His playing background is soccer. The athletic qualities he coaches—speed, strength, agility and control—matter across sports."}</p><Link href="/#coaches" className={styles.textLink}>Meet Coach Francis <ArrowRight size={16} /></Link></div>
      </section>
      <section className={`${styles.section} ${styles.visit}`}>
        <div><p className={styles.eyebrow}>Your first visit</p><h2>Train at City Arena.</h2><p>708 Washington Street<br />Pembroke, MA 02359</p><p>Bring water and comfortable athletic clothes. Families join us from Pembroke, Hanover and across the South Shore.</p><a className={styles.textLink} href="https://www.google.com/maps/search/?api=1&query=City+Arena+708+Washington+Street+Pembroke+MA+02359">Get directions <ArrowRight size={16} /></a></div>
        <div><h2>Good to know.</h2>{page.faqs.map((faq) => <details key={faq.question} className={styles.faq}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}<p className={styles.small}><Link href="/#reviews">Read family testimonials</Link> · <Link href="/write-review">Write a review</Link></p></div>
      </section>
      <section className={styles.section}><p className={styles.eyebrow}>Find the right fit</p><h2>Explore our other programs.</h2><div className={styles.related}>{programs.filter((item) => item.id !== program.id).map((item) => <Link href={programPath(item.id)} key={item.id}><CheckCircle size={20} /><span><strong>{item.name}</strong><small>{item.ageGroup} · {item.id === "mini-soccer" ? "Soccer foundations" : "All sports"}</small></span><ArrowRight size={20} /></Link>)}</div></section>
    </main>
    <footer className={styles.footer}><Link href="/">The Athlete Lab</Link><span>City Arena · Pembroke, Massachusetts</span><a href="mailto:theathletelab@yahoo.com">theathletelab@yahoo.com</a></footer>
  </div>;
}
