"use client";
import styles from "./Story.module.scss";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="container">
        <div className={styles.head}>
          <div className="badge">The People Behind AS</div>
          <h2 className="h2">Two founders. One shared belief.</h2>
          <p className="p">
            Weddings deserve more than planning — they deserve storytelling.
            AS blends structure with taste so every celebration feels effortless, personal, and beautifully executed.
          </p>
        </div>

        <div className={styles.grid}>
          <motion.div
            className={`${styles.card} cardHover`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <div className={styles.cardTop}>
              <h3 className={styles.name}>Rahul</h3>
              <span className={styles.role}>Strategy • Execution • Operations</span>
            </div>
            <p className={styles.desc}>
              Rahul brings calm structure to complex weddings — budgets, vendor negotiations,
              timelines, and on-ground coordination that runs like clockwork.
            </p>
            <ul className={styles.list}>
              <li>Planning frameworks & timelines</li>
              <li>Vendor + makeup management</li>
              <li>Budget structuring & negotiations</li>
              <li>On-day execution & management</li>
            </ul>
          </motion.div>

          <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <div className={styles.cardTop}>
              <h3 className={styles.name}>Devanshu</h3>
              <span className={styles.role}>Creative • Styling • Guest Experience</span>
            </div>
            <p className={styles.desc}>
              Devanshu shapes the aesthetic and experience — themes, ambience, décor styling,
              and the small details that make moments feel cinematic and personal.
            </p>
            <ul className={styles.list}>
              <li>Theme & moodboard direction</li>
              <li>Decor styling & ambience design</li>
              <li>Guest experience & hospitality flow</li>
              <li>Trend-led, timeless aesthetics</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          className={styles.pillars}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <div className={styles.pillarsTitle}>Built on three pillars</div>
          <div className={styles.pills}>
            <span>Planning</span>
            <span>Precision</span>
            <span>Personalization</span>
          </div>

          <div className={styles.bottomCta}>
            <div className={styles.line}>
              We don’t just organize weddings — we curate experiences.
            </div>
            <Link className="btn btnPrimary" href="/contact">Let’s Begin</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}