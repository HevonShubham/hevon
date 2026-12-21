import styles from './CoffeeChapter.module.css';
import Image from 'next/image';
import { product } from '@/lib/store';

export function WinterSky() {
  return <div className={styles.snowSky} aria-hidden="true" />;
}

export function WinterHero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="winter-title">
      <div className={styles.heroCopy}>
        <p className={styles.kicker}>HEVON · THE FIRST SIP</p>
        <h1 id="winter-title">New year.<br /> New reason to sip.</h1>
        <p>Before the clock strikes midnight, follow the falling coffee beans. They’re the first clue to what HEVON is brewing. The bottle stays under wraps—for now.</p>
        <div className={styles.actions}>
          <a href="#coffee-clues">Open the first clue</a>
          <a href="#waitlist">Join early access</a>
        </div>
      </div>
      <div className={styles.art}>
        <Image src="/campaign/hevon-winter-first-sip.webp" alt="HEVON’s smiling character reaches for a coffee bean under falling snow and golden stars" width={1024} height={1536} sizes="(max-width: 800px) 100vw, 42vw" className={styles.character} />
      </div>
    </section>
  );
}

export function CoffeeChapter() {
  return (
    <>
      <section id="coffee-clues" className={`${styles.reveal} ${styles.beanSection}`} aria-labelledby="clues-title">
        <div className={styles.beanSky} aria-hidden="true"><i/><i/><i/><i/><i/></div>
        <p className={styles.kicker}>THE MIDNIGHT COFFEE TRAIL</p>
        <h2 id="clues-title">Three clues. No spoilers.</h2>
        <div className={styles.clues}>
          <details><summary>The familiar smell</summary><p>You know it before the first sip. Coffee is where this story begins.</p></details>
          <details><summary>The unexpected pairing</summary><p>What if the coffee break you already look forward to could also be a moment for protein?</p></details>
          <details><summary>What’s still under wraps?</summary><p>The bottle, final recipe and launch timing. Until then, tell us what would make this a coffee you’d come back for.</p></details>
        </div>
        <a href="#waitlist">Get the next clue</a>
      </section>
      <section id="coffee-story" className={styles.story} aria-labelledby="story-heading">
        <p className={styles.kicker}>THE COFFEE CHAPTER</p>
        <h2 id="story-heading">Before the first sip.</h2>
        <p>Why pair coffee and protein? We wanted to start with a ritual people already enjoy, then explore what a ready-to-drink version could bring to an ordinary day.</p>
        <div className={styles.grid}>
          <article>
            <h3>India’s coffee story</h3>
            <p>The Coffee Board traces India’s coffee tradition to the hills of Karnataka. Today, coffee-growing regions include parts of the Western and Eastern Ghats. That’s India’s coffee story, not a sourcing claim for HEVON.</p>
            <a href="https://coffeeboard.gov.in/coffee-regions-india.html">Explore India’s coffee regions</a>
          </article>
          <article>
            <h3>From bean to brew</h3>
            <p>Where coffee is grown, how the beans are processed and roasted, and how they’re brewed all shape what you taste. Those are the details we want the bottle’s future Origin Passport to explain.</p>
            <p className={styles.note}>Batch origin, extraction method and production location are not yet published.</p>
          </article>
          <article>
            <h3>Protein in everyday life</h3>
            <p>Protein isn’t just for the gym. Start with what you eat and drink across your day, then explore HEVON’s private, educational adult baseline and food-awareness quiz.</p>
            <a href="#discover">Explore the awareness tools</a>
          </article>
        </div>
      </section>
      {!product.available && (
        <section id="shop" className={styles.reveal} aria-labelledby="reveal-heading">
          <p className={styles.kicker}>THE FIRST DROP · IN DEVELOPMENT</p>
          <h2 id="reveal-heading">Coffee is the first clue.</h2>
          <p>HEVON Coffee is our first ready-to-drink protein coffee in development. The bottle reveal, final nutrition and launch timing will follow when they’re ready.</p>
          <a href="#waitlist">Be first to hear</a>
        </section>
      )}
    </>
  );
}
