import type { Metadata, Viewport } from "next";
import "./styles/system.css";
import SiteChrome from "./components/SiteChrome";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./lib/site";

const ogImage = `${SITE_URL}/images/og-unica.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: "Unica Automobili — Carrozzeria contemporanea italiana", template: "%s — Unica Automobili" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["Unica Automobili", "carrozzeria", "coachbuilding", "Venere", "Breadvan", "Bergamo", "auto su misura", "GranTurismo"],
  openGraph: { type: "website", locale: "it_IT", siteName: SITE_NAME, title: "Unica Automobili — Carrozzeria contemporanea italiana", description: SITE_DESCRIPTION, url: `${SITE_URL}/`, images: [{ url: ogImage, width: 1200, height: 630, alt: "Venere di Unica Automobili" }] },
  twitter: { card: "summary_large_image", title: "Unica Automobili", description: SITE_DESCRIPTION, images: [ogImage] },
  alternates: { canonical: `${SITE_URL}/` },
};

export const viewport: Viewport = { themeColor: "#09090a", colorScheme: "dark" };

const organization = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  email: CONTACT_EMAIL,
  logo: `${SITE_URL}/images/unica-logo.jpeg`,
  image: ogImage,
  address: { "@type": "PostalAddress", addressLocality: "Bergamo", addressCountry: "IT" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it">
    <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <SiteChrome>{children}</SiteChrome>
    </body>
  </html>;
}
