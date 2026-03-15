"use client";
import styles from "./ContactStrip.module.scss";
import Link from "next/link";
import { site } from "@/content/site";

export default function ContactStrip() {
  return (
    <section className={styles.wrap} id="contact">
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <div className={styles.kicker}>Let’s plan something beautiful.</div>
          <div className={styles.copy}>
            Tell us your city + dates — we’ll take it from there. Form-first, WhatsApp always open.
          </div>
          <div className={styles.meta}>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <span>•</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>

        <div className={styles.right}>
          <Link className="btn btnPrimary" href="/contact">Start Your Enquiry</Link>
          <a className="btn btnOutline" href={site.whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}