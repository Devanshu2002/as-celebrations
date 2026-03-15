"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import MobileCTA from "@/components/MobileCTA/MobileCTA";
import styles from "./contact.module.scss";
import { site } from "@/content/site";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvzwqlqy";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const data = await res.json();

      if (res.ok) {
        setIsSuccess(true);
        form.reset();
      } else {
        setError(data?.errors?.[0]?.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className={styles.wrap}>
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.kicker}>Enquiry</div>
            <h1 className={styles.h1}>Let’s plan something beautiful.</h1>
            <p className={styles.sub}>
              We keep packages off the website — every wedding is curated after a conversation.
              Share a few details and we’ll respond within 24 hours.
            </p>

            <div className={styles.grid}>
              <div className={styles.card}>
                {!isSuccess ? (
                  <>
                    <div className={styles.cardTitle}>Tell us about your celebration</div>
                    <div className={styles.cardSub}>
                      Fill in the essentials and our team will get back to you with the next steps.
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                      <input type="hidden" name="_subject" value="New Wedding Enquiry — AS Wedding Planners" />

                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label htmlFor="name">Full Name*</label>
                          <input id="name" name="name" type="text" placeholder="Your name" required />
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="phone">Phone Number*</label>
                          <input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
                        </div>
                      </div>

                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label htmlFor="email">Email</label>
                          <input id="email" name="email" type="email" placeholder="you@example.com" />
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="city">City*</label>
                          <input id="city" name="city" type="text" placeholder="Delhi, Goa, Udaipur..." required />
                        </div>
                      </div>

                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label htmlFor="date">Wedding / Event Date*</label>
                          <input id="date" name="date" type="text" placeholder="DD/MM/YYYY or Month" required />
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="events">Events Needed</label>
                          <input id="events" name="events" type="text" placeholder="Haldi, Mehendi, Wedding, Reception..." />
                        </div>
                      </div>

                      <div className={styles.row}>
                        <div className={styles.field}>
                          <label htmlFor="guests">Guest Count</label>
                          <input id="guests" name="guests" type="text" placeholder="Approx. number of guests" />
                        </div>

                        <div className={styles.field}>
                          <label htmlFor="venue">Venue Status</label>
                          <select id="venue" name="venue">
                            <option value="">Select one</option>
                            <option value="not-decided">Not decided yet</option>
                            <option value="shortlisting">Currently shortlisting</option>
                            <option value="finalised">Already finalised</option>
                          </select>
                        </div>
                      </div>

                      <div className={styles.field}>
                        <label htmlFor="budget">Budget Range</label>
                        <input id="budget" name="budget" type="text" placeholder="Optional" />
                      </div>

                      <div className={styles.field}>
                        <label htmlFor="message">Tell us about your celebration*</label>
                        <textarea
                          id="message"
                          name="message"
                          placeholder="Share your style, vision, priorities, or anything you'd like us to know."
                          required
                        />
                      </div>

                      <div className={styles.actions}>
                        <button type="submit" className="btn btnPrimary" disabled={isSubmitting}>
                          {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                        </button>

                        <a
                          className="btn btnOutline"
                          href={site.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          WhatsApp?
                        </a>
                        <a
                          className="btn btnOutline"
                          href="/brochure/as-wedding-planners-brochure.pdf"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Brochure
                        </a>
                      </div>

                      {error ? <div className={styles.error}>{error}</div> : null}
                    </form>

                    <div className={styles.note}>
                      Prefer a direct conversation? Reach us on WhatsApp or call — we’re happy to help.
                    </div>
                  </>
                ) : (
                  <div className={styles.successCard}>
                    <div className={styles.successTitle}>Enquiry received ✨</div>
                    <p className={styles.successText}>
                      Thank you for reaching out. We’ve received your details and will get back to you within 24 hours.
                    </p>

                    <div className={styles.actions}>
                      <button
                        type="button"
                        className="btn btnPrimary"
                        onClick={() => setIsSuccess(false)}
                      >
                        Submit Another Enquiry
                      </button>

                      <a
                        className="btn btnOutline"
                        href={site.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.side}>
                <div className={styles.sideBlock}>
                  <div className={styles.sideTitle}>Our Contact</div>

                  <a className={styles.link} href={`tel:${site.phone.replace(/\s/g, "")}`}>
                    {site.phone} <span>Call</span>
                  </a>

                  <a className={styles.link} href={site.whatsappUrl} target="_blank" rel="noreferrer">
                    WhatsApp <span>Chat</span>
                  </a>

                  <a className={styles.link} href={`mailto:${site.email}`}>
                    {site.email} <span>Email</span>
                  </a>

                  <a className={styles.link} href={site.instagramUrl} target="_blank" rel="noreferrer">
                    @{site.instagramHandle} <span>Instagram</span>
                  </a>
                </div>

                <div className={styles.sideBlock}>
                  <div className={styles.sideTitle}>Where we plan</div>
                  <div className={styles.pills}>
                    {site.cities.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.sideBlock}>
                  <div className={styles.sideTitle}>What happens next</div>
                  <ol className={styles.steps}>
                    <li>We review your enquiry</li>
                    <li>A quick discovery call (10–15 min)</li>
                    <li>We suggest the next best planning steps</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
