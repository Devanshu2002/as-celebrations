import styles from "./Footer.module.scss";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <img className={styles.logo} src="/brand/crest.png" alt={site.brand} />
          <div>
            <div className={styles.name}>{site.brand}</div>
            <div className={styles.tagline}>{site.motto}</div>
          </div>
        </div>

        <div className={styles.links}>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.iconLink}
            aria-label="Instagram"
          >
            <InstagramIcon className={styles.svg} />
            <span className={styles.label}>Instagram</span>
          </a>

          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.iconLink}
            aria-label="WhatsApp"
          >
            <WhatsAppIcon className={styles.svg} />
            <span className={styles.label}>Whatsapp</span>
          </a>

          <a
            href={`mailto:${site.email}`}
            className={styles.iconLink}
            aria-label="Email"
          >
            <MailIcon className={styles.svg} />
            <span className={styles.label}>Email</span>
          </a>

          <a
            href="/brochure/as-wedding-planners-brochure.pdf"
            target="_blank"
            rel="noreferrer"
            className={styles.iconLink}
            aria-label="Brochure"
          >
            <BrochureIcon className={styles.svg} />
            <span className={styles.label}>Brochure</span>
          </a>
        </div>

        <div className={styles.copy}>
          © {new Date().getFullYear()} {site.domainFuture}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/** Minimal, premium monochrome icons (no external libraries) */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <span className={styles.icon}>
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-.9a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z" />
      </svg>
    </span>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <span className={styles.icon}>
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a9.9 9.9 0 0 0-9.9 9.9c0 1.7.44 3.3 1.28 4.74L2 22l5.5-1.44A9.86 9.86 0 0 0 12 21.8a9.9 9.9 0 0 0 0-19.8Zm0 17.8a7.9 7.9 0 0 1-3.99-1.09l-.29-.17-3.26.85.87-3.18-.19-.31A7.86 7.86 0 1 1 12 19.8Zm4.55-5.72c-.25-.12-1.47-.72-1.69-.8-.22-.08-.38-.12-.54.12-.16.25-.62.8-.76.96-.14.16-.28.19-.53.06-.25-.12-1.05-.39-2-1.25-.74-.66-1.24-1.48-1.38-1.73-.14-.25-.02-.38.11-.5.12-.12.25-.28.37-.42.12-.14.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.54-1.3-.74-1.78-.19-.46-.38-.4-.54-.4h-.46c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.31.98 2.47.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.22-.16-.47-.28Z" />
      </svg>
    </span>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <span className={styles.icon}>
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.2l8 5.1 8-5.1V7H4Zm16 10V9.55l-7.46 4.76a1 1 0 0 1-1.08 0L4 9.55V17h16Z" />
      </svg>
    </span>
  );
}

function BrochureIcon({ className }: { className?: string }) {
  return (
    <span className={styles.icon}>
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/>
        <path d="M14 2v5h5"/>
        <path d="M9 13h6"/>
        <path d="M9 17h6"/>
      </svg>
    </span>
  );
}