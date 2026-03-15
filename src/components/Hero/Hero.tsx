"use client";
import styles from "./Hero.module.scss";
import { motion } from "framer-motion";
import Link from "next/link";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <div className="badge">Pan-India • Curated Planning • Refined Celebrations</div>
            <h1 className="h1">{site.hero.headline}</h1>
            <p className="p">{site.hero.sub}</p>

            <div className={styles.actions}>
              <Link className="btn btnPrimary" href="/contact">Plan My Wedding</Link>
              <a className="btn btnOutline" href={site.whatsappUrl} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </div>

            <p className={styles.cities}>
              {site.cities.join(" • ")}
            </p>
          </motion.div>
        </div>

        <motion.div className={styles.visual} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className={styles.frame}>
            <img src="/images/ayusshkichahat/04.jpeg" alt="AyusshkiChahat" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}