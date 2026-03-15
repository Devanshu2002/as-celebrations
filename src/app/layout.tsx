import "./globals.scss";
import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.brand} — ${site.motto}`,
  description:
    "Modern, minimal wedding planning across India. Boutique planning, precision execution, unforgettable celebrations.",
  metadataBase: new URL("https://ascelebrations.in"),

  keywords: [
    "AS Wedding Planners",
    "AS Celebrations",
    "wedding planner India",
    "wedding planner in India",
    "luxury wedding planner India",
    "boutique wedding planner India",
    "destination wedding planner India",
    "Indian wedding planner",
    "Hindu wedding planner",
    "modern wedding planner India",
    "premium wedding planner India",
    "wedding planner Delhi",
    "wedding planner Faridabad",
    "wedding planner Noida",
    "wedding planner Gurugram",
    "wedding planner Gurgaon",
    "wedding planner Udaipur",
    "wedding planner Goa",
    "destination wedding planner Goa",
    "destination wedding planner Udaipur",
    "wedding decor planner India",
    "wedding coordination India",
    "wedding management company India",
    "bridal event planner India",
    "luxury wedding coordination",
    "Indian wedding decor and planning",
    "venue selection wedding planner",
    "guest hospitality wedding planner",
    "wedding vendor management",
    "wedding photography coordination",
    "custom wedding hampers India",
    "wedding planning services India",
    "real weddings India",
    "boutique celebrations India"
  ],

  authors: [{ name: site.brand }],
  creator: site.brand,
  publisher: site.brand,

  openGraph: {
    title: `${site.brand} — ${site.motto}`,
    description:
      "Modern, minimal wedding planning across India. Boutique planning, precision execution, unforgettable celebrations.",
    url: "https://ascelebrations.in",
    siteName: site.brand,
    images: [
      {
        url: "/og.jpeg",
        width: 1200,
        height: 630,
        alt: `${site.brand} — ${site.motto}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.brand} — ${site.motto}`,
    description:
      "Modern, minimal wedding planning across India. Boutique planning, precision execution, unforgettable celebrations.",
    images: ["/og.jpeg"],
  },

  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },

  alternates: {
    canonical: "https://ascelebrations.in",
  },

  category: "wedding planning",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}