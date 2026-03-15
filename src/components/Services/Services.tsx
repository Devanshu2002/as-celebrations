"use client";
import styles from "./Services.module.scss";
import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    title: "Full Wedding Planning",
    desc: "From first call to final farewell — timelines, vendors, budgets, and execution."
  },
  {
    title: "Budget Structuring",
    desc: "Luxury aesthetics with financial clarity — no chaos, no surprises."
  },
  {
    title: "Venue Selection & Shortlisting",
    desc: "Finding the perfect setting — curated venue options, site visits, and final selection support."
  },
  {
    title: "Decor & Styling",
    desc: "Theme, mandap, stage, florals, ambience — minimal, premium, unforgettable."
  },
  {
    title: "Vendor & Makeup Management",
    desc: "Trusted partners, curated options, negotiations, and seamless coordination."
  },
  {
    title: "Photo & Film Coverage",
    desc: "Handpicked photographers and film teams — capturing every moment with artistry and care."
  },
  {
    title: "Guest Hospitality",
    desc: "Let us take care of all your save the dates, invitations, RSVP'S and your table plan."
  },
  {
    title: "Customized Gifting & Hampers",
    desc: "Thoughtfully curated welcome gifts and hampers — designed to reflect your story and celebration."
  },
  {
    title: "On-Day Execution",
    desc: "We run the show quietly in the background — you stay present in the moment."
  }
];
export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className={styles.head}>
          <div className="badge">What We Curate</div>
          <h2 className="h2">Every detail, thoughtfully managed.</h2>
          <p className="p">
            A boutique team for modern Indian weddings — designed with taste, delivered with precision.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className={`${styles.card} cardHover`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
            >
              <div className={styles.cardTop}>
                <h3 className={styles.title}>{s.title}</h3>
                <div className={styles.dot} />
              </div>
              <p className={styles.desc}>{s.desc}</p>
              <Link className={styles.link} href="/contact">
                Book Now <span className={styles.arrow}>→</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}