import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CHURCH } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import ScrollManager from "@/components/layout/ScrollManager";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(CHURCH.url),
  title: {
    default:
      "JCFOLOM | Jesus Christ For Our Land Outreach Ministries – Overcomers Assembly",
    template: "%s | JCFOLOM – Overcomers Assembly",
  },
  description:
    "Spirit-filled family church in Northeastern Nigeria founded 1995. Streams of Life, Jalingo. Worship, outreach, and community transformation. A home for all.",
  keywords: [
    "JCFOLOM",
    "Overcomers Assembly",
    "Streams of Life Jalingo",
    "church in Jalingo",
    "church in Taraba State",
    "Bishop Jesse Dibal",
    "Northeastern Nigeria church",
    "Christian church Nigeria",
  ],
  authors: [{ name: CHURCH.name }],
  creator: CHURCH.name,
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: CHURCH.url,
    siteName: `${CHURCH.shortName} – ${CHURCH.aka}`,
    title:
      "JCFOLOM – Jesus Christ For Our Land Outreach Ministries | Overcomers Assembly",
    description:
      "A Spirit-filled family church in Northeastern Nigeria since 1995. Streams of Life, Jalingo. A home for all.",
    images: [
      {
        url: "/hero.jpg",
        width: 1512,
        height: 1000,
        alt: "JCFOLOM – Overcomers Assembly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JCFOLOM – Overcomers Assembly",
    description:
      "Spirit-filled family church in Northeastern Nigeria since 1995. A home for all.",
    images: ["/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#1A1A2E",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: CHURCH.name,
  alternateName: [CHURCH.shortName, CHURCH.aka, "Streams of Life"],
  description:
    "Spirit-filled family church in Northeastern Nigeria founded in 1995.",
  url: CHURCH.url,
  logo: `${CHURCH.url}/logo.jpg`,
  image: `${CHURCH.url}/hero.jpg`,
  telephone: CHURCH.phone,
  email: CHURCH.email,
  foundingDate: "1995-06",
  founder: { "@type": "Person", name: CHURCH.leader },
  slogan: CHURCH.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Streams of Life Avenue",
    addressLocality: CHURCH.city,
    addressRegion: CHURCH.state,
    addressCountry: "NG",
  },
  sameAs: ["https://www.facebook.com/profile.php?id=61555039127267"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollManager />
        <PageTransition />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
