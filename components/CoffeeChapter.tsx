import styles from './CoffeeChapter.module.css';
import Image from 'next/image';
import { product } from '@/lib/store';

export function WinterHero() {
  return (
    <section id="home" className={styles.hero} aria-labelledby="winter-title">
      <div className={styles.heroCopy}>
        <p className={styles.kicker}>HEVON · THE DECEMBER EDIT</p>
        <h1 id="winter-title">Something good<br /> is brewing.</h1>
        <p>Merry Christmas and a happy New Year from HEVON. Here’s to coffee with good company, a little time to slow down, and something new to look forward to.</p>
        <div className={styles.actions}>
          <a href="#coffee-clues">Open the first clue</a>
          <a href="#waitlist">Join early access</a>
        </div>
      </div>
      <div className={styles.art}>
        <Image src="/campaign/hevon-b4.webp" alt="HEVON’s character B4, wearing white glasses and the orange crescent" width={720} height={1080} sizes="(max-width: 800px) 90vw, 40vw" className={styles.character} />
      </div>
    </section>
  );
}

export function CoffeeChapter() {
  return (
    <>
      <section id="coffee-clues" className={styles.reveal} aria-labelledby="clues-title">
        <p className={styles.kicker}>B4’S DECEMBER NOTE</p>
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
