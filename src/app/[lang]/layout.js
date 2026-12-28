import { Suspense } from "react";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Cursor from "@/components/cursor/Cursor";
import Footer from "@/components/Footer";
import Dust from "@/components/grains/Dust";
import Header from "@/components/Header";
import InlineScript from "@/components/InlineScript";
import { LanguageProvider } from "@/components/Language";
import RestOffscreen from "@/components/RestOffscreen";
import SmoothScroll from "@/components/SmoothScroll";
import ThemeScript from "@/components/ThemeScript";
import { site, socials } from "@/data/site";
import { languages } from "@/text";
import { getLanguage } from "@/text/server";
import "../globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: ["lp0j-kJDrPDEHKehxKcbNIPWXLkVJUyU4bSLHDrUOCw", "R3RMFKMyoSwpHfsq1FMfSSbW0gEe_XgxJciwNPQ2dDk"],
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Front-End Web Developer",
  address: { "@type": "PostalAddress", addressLocality: "Medan", addressCountry: "ID" },
  sameAs: socials.filter((s) => s.label !== "WhatsApp").map((s) => s.href),
};

// Changing language loads a new page. This puts the visitor back where they were before it is first shown.
const scrollScript = `(function(){try{var y=sessionStorage.getItem("scroll");if(y){sessionStorage.removeItem("scroll");scrollTo({top:+y,behavior:"instant"})}}catch(e){}})()`;

export default async function RootLayout({ children }) {
  const { lang, text } = await getLanguage();

  return (
    <html lang={lang} data-theme="dark" className={geist.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-text focus:px-4 focus:py-2 focus:text-paper">
          {text.header.skip}
        </a>
        <Dust />
        <LanguageProvider lang={lang} text={text}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LanguageProvider>
        <Suspense fallback={null}>
          <RestOffscreen />
          <SmoothScroll />
        </Suspense>
        <Cursor />
        <InlineScript code={scrollScript} />
        <Analytics />
      </body>
    </html>
  );
}
