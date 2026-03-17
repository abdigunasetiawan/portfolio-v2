export const metadata = {
  title: "Abdi Guna Setiawan | Frontend Web Developer Medan & Binjai",
  description: "Website Portfolio Abdi Guna Setiawan, seorang Frontend Web Developer profesional di Medan dan Binjai. Spesialis dalam React, Next.js, dan UI/UX modern.",
  keywords: ["Frontend Developer Medan", "Web Developer Medan", "Frontend Developer Binjai", "Web Developer Binjai", "Abdi Guna Setiawan", "Next.js Developer Indonesia", "React Developer Medan"],
  openGraph: {
    type: "website",
    url: "https://abdi-dev.vercel.app/",
    title: "Abdi Guna Setiawan | Frontend Web Developer Medan & Binjai",
    description: "Website Portfolio Abdi Guna Setiawan, seorang Frontend Web Developer profesional di Medan dan Binjai. Spesialis dalam React, Next.js, dan UI/UX modern.",
    images: [
      {
        url: "https://abdi-dev.vercel.app/meta-bg.png",
        width: 1200,
        height: 630,
        alt: "Abdi Guna Setiawan Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    url: "https://abdi-dev.vercel.app/",
    title: "Abdi Guna Setiawan | Frontend Web Developer Medan & Binjai",
    description: "Website Portfolio Abdi Guna Setiawan, seorang Frontend Web Developer profesional di Medan dan Binjai. Spesialis dalam React, Next.js, dan UI/UX modern.",
    images: ["https://abdi-dev.vercel.app/meta-bg.png"],
  },
  verification: {
    google: "lp0j-kJDrPDEHKehxKcbNIPWXLkVJUyU4bSLHDrUOCw",
    google: "R3RMFKMyoSwpHfsq1FMfSSbW0gEe_XgxJciwNPQ2dDk",
  },
};

import "./globals.css";
import { Geist } from "next/font/google";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-smooth-scroll="true"
      suppressHydrationWarning
    >
      <head>
        {/* Google Fonts (Loaded via next/font/google) */}

        {/* Favicon */}
        <link
          rel="icon"
          href="/favicon.svg"
          type="image/svg+xml"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link
          rel="manifest"
          href="/site.webmanifest"
        />

        {/* Prevent Dark Mode FOUC */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var v = localStorage.getItem('theme');
                  if (v === 'dark' || !v) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geist.variable} font-geist text-blax-950 dark:text-blax-200 font-medium dark:bg-[#0a0a0a]`}
        suppressHydrationWarning
      >
        <div
          id="root"
          className="overflow-x-hidden"
        >
          {children}
        </div>
      </body>
    </html>
  );
}
