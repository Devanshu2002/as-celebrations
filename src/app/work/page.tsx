import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";
import styles from "./work.module.scss";
import MobileCTA from "@/components/MobileCTA/MobileCTA";

const ayusshkiChahatPreview = [
  "/images/ayusshkichahat/09.jpeg",
  "/images/ayusshkichahat/08.jpeg",
  "/images/ayusshkichahat/06.jpeg",
];

const ayusshkiChahatGallery = [
  "/images/ayusshkichahat/01.jpeg",
  "/images/ayusshkichahat/02.jpeg",
  "/images/ayusshkichahat/03.jpeg",
  "/images/ayusshkichahat/04.jpeg",
  "/images/ayusshkichahat/05.jpeg",
  "/images/ayusshkichahat/06.jpeg",
  "/images/ayusshkichahat/07.jpeg",
  "/images/ayusshkichahat/08.jpeg",
];

const saGhaPrimary = [
  "/images/theweddingsagha/01.jpeg", // fireworks hero
  "/images/theweddingsagha/02.jpeg", // floral stage
  "/images/theweddingsagha/03.jpeg", // draped entrance
];

const saGhaSecondary = [
  "/images/theweddingsagha/06.jpeg", // night mandap
  "/images/theweddingsagha/04.jpeg", // palace setup
  "/images/theweddingsagha/05.jpeg", // floral sofa
];

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main className={styles.wrap}>
        <section className={styles.intro}>
          <div className="container">
            <div className={styles.kicker}>Signature Celebrations</div>
            <h1 className={styles.h1}>Weddings we’ve helped bring to life.</h1>
            <p className={styles.sub}>
              A curated look at the celebrations we’ve planned, styled, and executed with care.
            </p>
          </div>
        </section>

        {/* AyusshkiChahat */}
        <section className="section">
          <div className="container">
            <div className={styles.project}>
              <div className={styles.content}>
                <div className={styles.projectTag}>Featured Celebration</div>
                <h2 className={styles.h2}>#AyusshkiChahat</h2>
                <p className={styles.p}>
                  A celebration designed to feel grand yet intimate — with premium styling,
                  seamless hospitality, and calm on-ground execution.
                </p>

                <ul className={styles.list}>
                  <li>Theme direction & decor styling</li>
                  <li>Vendor and makeup coordination</li>
                  <li>Guest hospitality & event flow</li>
                  <li>Budget structuring & execution timelines</li>
                </ul>
              </div>

              <div className={styles.previewGrid}>
                {ayusshkiChahatPreview.map((src, i) => (
                  <div
                    key={src}
                    className={`${styles.previewTile} ${i === 0 ? styles.largeTile : ""}`}
                  >
                    <img src={src} alt={`AyusshkiChahat ${i + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.galleryHead}>
              <h3 className={styles.smallHeading}>Gallery</h3>
              <p className={styles.p}>A glimpse into the celebration.</p>
            </div>

            <div className={styles.gallery}>
              {ayusshkiChahatGallery.map((src, i) => (
                <div className={styles.tile} key={src}>
                  <img src={src} alt={`AyusshkiChahat gallery ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TheWeddingSaGha */}
        <section className="section">
          <div className="container">
            <div className={`${styles.project} ${styles.reverse}`}>
              <div className={styles.previewGridAlt}>
                {saGhaPrimary.map((src, i) => (
                  <div
                    key={src}
                    className={`${styles.previewTile} ${i === 0 ? styles.largeTileAlt : ""}`}
                  >
                    <img src={src} alt={`TheWeddingSaGha ${i + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>

              <div className={styles.content}>
                <div className={styles.projectTag}>Collaborative Celebration</div>
                <h2 className={styles.h2}>#TheWeddingSaGha</h2>
                <p className={styles.p}>
                  A vibrant and joyful celebration brought to life through thoughtful coordination,
                  elegant decor moments, and a strong guest experience from start to finish.
                </p>

                <p className={styles.note}>
                  This wedding was <strong>co-managed in collaboration with a partner planning team</strong>,
                  where we contributed to coordination, decor alignment, and guest experience execution.
                </p>

                <ul className={styles.list}>
                  <li>Co-managed planning & execution support</li>
                  <li>Decor styling alignment</li>
                  <li>Guest experience & event coordination</li>
                  <li>Vendor support across celebration moments</li>
                </ul>
              </div>
            </div>

            <div className={styles.secondaryRow}>
              {saGhaSecondary.map((src, i) => (
                <div className={styles.wideTile} key={src}>
                  <img src={src} alt={`TheWeddingSaGha detail ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className="container">
            <div className={styles.finalCard}>
              <div>
                <div className={styles.finalTitle}>Planning your own celebration?</div>
                <div className={styles.finalSub}>
                  Tell us your city + dates — we’ll help you shape something timeless.
                </div>
              </div>
              <Link className="btn btnPrimary" href="/contact">
                Start Your Enquiry
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}