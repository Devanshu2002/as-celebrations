"use client";
import styles from "./FeaturedWork.module.scss";
import { motion } from "framer-motion";
import Link from "next/link";

const highlights = [
  "Theme conceptualization & décor direction",
  "Vendor + makeup coordination",
  "Guest hospitality & flow management",
  "On-ground execution & timelines"
];

const gallery = [
  "/images/ayusshkichahat/01.jpeg",
  "/images/ayusshkichahat/02.jpeg",
  "/images/ayusshkichahat/03.jpeg",
  "/images/ayusshkichahat/04.jpeg",
  "/images/ayusshkichahat/05.jpeg",
  "/images/ayusshkichahat/06.jpeg",
  "/images/ayusshkichahat/07.jpeg",
  "/images/ayusshkichahat/08.jpeg"
];

export default function FeaturedWork() {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className={styles.head}>
          <div className="badge">Signature Celebrations</div>
          <h2 className="h2">#AyusshkiChahat</h2>
          <p className="p">
            A celebration designed to feel grand yet intimate — with seamless flow across moments,
            hospitality, and premium styling.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left: story + bullets */}
          <motion.div
            className={styles.story}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <h3 className={styles.title}>What we curated</h3>
            <ul className={styles.list}>
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div className={styles.note}>
              We keep pricing off the website — every wedding is planned after a conversation.
            </div>

            <div className={styles.actions}>
              <Link className="btn btnPrimary" href="/work">View Full Story</Link>
              <Link className="btn btnOutline" href="/contact">Plan My Wedding</Link>
            </div>
          </motion.div>

          {/* Right: gallery */}
          <div className={styles.gallery}>
            {gallery.map((src, i) => (
              <motion.div
                key={src}
                className={`${styles.tile} cardHover`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.03 }}
              >
                <img src={src} alt={`AyusshkiChahat ${i + 1}`} loading="lazy" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}