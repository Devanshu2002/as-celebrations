"use client";
import styles from "./Process.module.scss";
import { motion } from "framer-motion";
import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "We understand your story, traditions, priorities, guest profile, and vision."
  },
  {
    num: "02",
    title: "Design",
    desc: "Theme direction, moodboard, vendor shortlists, and experience planning — curated, not copied."
  },
  {
    num: "03",
    title: "Structure",
    desc: "Budgets, timelines, responsibilities, logistics — so everything runs calmly and on time."
  },
  {
    num: "04",
    title: "Celebrate",
    desc: "We execute quietly in the background while you stay present in every moment."
  }
];

export default function Process() {
  return (
    <section id="process" className={styles.wrap}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <div className={styles.badge}>How We Work</div>
          <h2 className={styles.h2}>Planning that feels effortless.</h2>
          <p className={styles.p}>
            A clear process means fewer surprises, better decisions, and a wedding that flows beautifully.
          </p>
        </div>

        <div className={styles.grid}>
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className={styles.card}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <div className={styles.top}>
                <div className={styles.num}>{s.num}</div>
                <div className={styles.goldLine} />
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <div className={styles.ctaText}>
            Ready to begin?
            <span> Tell us your dates + city — we’ll take it from there.</span>
          </div>
          <Link className={styles.ctaBtn} href="/contact">
            Start Your Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}