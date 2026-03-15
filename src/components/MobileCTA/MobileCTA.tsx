"use client";

import { useEffect, useState } from "react";
import styles from "./MobileCTA.module.scss";
import Link from "next/link";
import { site } from "@/content/site";

export default function MobileCTA() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    let raf = 0;

    const update = () => {
      const rect = footer.getBoundingClientRect();
      // Hide when footer is near/inside viewport (tweak 120px if you want)
      const shouldHide = rect.top < window.innerHeight - 120;
      setHide(shouldHide);
      raf = 0;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update(); // initial
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
  <div className={`${styles.bar} ${hide ? styles.hide : ""}`}>
    <a
      className={styles.btn}
      href={site.whatsappUrl}
      target="_blank"
      rel="noreferrer"
    >
      WhatsApp
    </a>

    <Link className={`${styles.btn} ${styles.primary}`} href="/contact">
      Enquire
    </Link>
  </div>
);
}