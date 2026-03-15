"use client";
import styles from "./Navbar.module.scss";
import Link from "next/link";
import { site } from "@/content/site";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lock body scroll when menu open + handle ESC
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Detect scroll for premium navbar effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label={`${site.brand} home`}>
          <img
            src="/brand/crest.png"
            alt="AS Wedding Planners"
            className={styles.logoImg}
          />
          <span className={styles.logoText}>{site.domainFuture}</span>
        </Link>

        {/* Desktop nav */}
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/#services">What We Curate</Link>
          <Link href="/#process">How We Work</Link>
          <Link href="/work">Celebrations</Link>
          <Link href="/#story">Our Story</Link>
        </nav>

        {/* Desktop CTAs */}
        <div className={styles.cta}>
          <a
            className="btn btnOutline"
            href={site.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <Link className="btn btnPrimary" href="/contact">
            Plan My Wedding
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`${styles.menuBtn} ${open ? styles.menuBtnOpen : ""}`}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`}
        onClick={close}
        aria-hidden={!open}
      />

      {/* Drawer */}
      <aside className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}>
        <div className={styles.drawerTop}>
          <div className={styles.drawerBrand}>
            <img
              className={styles.drawerLogo}
              src="/brand/crest.png"
              alt={site.brand}
            />
            <div>
              <div className={styles.drawerName}>{site.brand}</div>
              <div className={styles.drawerTag}>{site.motto}</div>
            </div>
          </div>

          <button className={styles.closeBtn} onClick={close} aria-label="Close menu">
            ✕
          </button>
        </div>

        <div className={styles.drawerNav}>
          <Link href="/#services" onClick={close}>What We Curate</Link>
          <Link href="/#process" onClick={close}>How We Work</Link>
          <Link href="/work" onClick={close}>Celebrations</Link>
          <Link href="/#story" onClick={close}>Our Story</Link>
        </div>

        <div className={styles.drawerCtas}>
          <a
            className="btn btnOutline"
            href={site.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={close}
          >
            WhatsApp
          </a>
          <Link className="btn btnPrimary" href="/contact" onClick={close}>
            Plan My Wedding
          </Link>
        </div>

        <div className={styles.drawerFoot}>
          Delhi • Faridabad • Noida • Gurugram • Udaipur • Goa
        </div>
      </aside>
    </header>
  );
}