export const metadata = {
  title: "Abdi Guna Setiawan | Frontend Web Developer Medan & Binjai",
  description: "Website Portfolio Abdi Guna Setiawan, seorang Frontend Web Developer profesional di Medan dan Binjai. Spesialis dalam React, Next.js, dan UI/UX modern.",
  keywords: ["Abdi Guna Setiawan", "Abdi Guna Setiawan Portfolio", "Abdi Guna Setiawan Developer", "Software Engineer Medan", "Software Engineer Binjai", "Software Engineer Indonesia", "Software Developer Medan", "Software Developer Binjai", "Web Programmer Medan", "Web Programmer Binjai", "Junior Software Engineer", "Frontend Software Engineer", "Full Stack Developer Medan", "Professional Programmer Medan", "Frontend Developer Medan", "Frontend Developer Binjai", "Frontend Developer Indonesia", "Next.js Developer Indonesia", "Next.js Developer Medan", "React Developer Medan", "React Developer Binjai", "Tailwind CSS Developer", "TypeScript Developer Indonesia", "JavaScript Developer Medan", "Modern Web Developer", "UI/UX Designer Medan", "Jasa Pembuatan Website Medan", "Jasa Pembuatan Website Binjai", "Jasa Web Developer Medan", "Jasa Programmer Web Medan", "Pembuatan Landing Page Medan", "Web Development Services North Sumatra", "Freelance Programmer Medan", "Freelance Web Developer Binjai", "Frontend Developer Portfolio", "Software Engineer Portfolio", "Web Developer for Hire", "Junior Web Developer Medan", "Tech Internship Medan", "Frontend Engineer Portfolio", "Hire Frontend Developer in Medan", "Best Web Developer in Binjai", "Next.js and Tailwind CSS Specialist Indonesia", "Responsive Website Developer Medan", "Situs Portfolio Abdi Guna Setiawan"],
  openGraph: {
    type: "website",
    url: "https://abdi-dev.vercel.app/",
    title: "Abdi Guna Setiawan | Frontend Web Developer Medan & Binjai",
    description: "Website Portfolio Abdi Guna Setiawan, seorang Frontend Web Developer di Medan dan Binjai. Spesialis dalam React, Next.js, dan UI/UX modern.",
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
