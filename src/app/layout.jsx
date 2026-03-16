export const metadata = {
  title: "Abdi Dev",
  description: "Abdi Guna Setiawan's Portfolio Website | Frontend Web Developer",
  openGraph: {
    type: "website",
    url: "https://abdi-dev.vercel.app/",
    title: "Abdi Dev",
    description: "Abdi Guna Setiawan's Portfolio Website | Frontend Web Developer",
    images: [
      {
        url: "https://abdi-dev.vercel.app/meta-bg.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    url: "https://abdi-dev.vercel.app/",
    title: "Abdi Dev",
    description: "Abdi Guna Setiawan's Portfolio Website | Frontend Web Developer",
    images: ["https://abdi-dev.vercel.app/meta-bg.png"],
  },
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-smooth-scroll="true"
      suppressHydrationWarning
    >
      <head>
        {/* Google Fonts */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap"
          rel="stylesheet"
        />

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
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/abdigunasetiawan/css-layout-helper/index.css"
        />
        <script
          src="https://cdn.jsdelivr.net/gh/abdigunasetiawan/css-layout-helper/index.js"
          defer
        ></script>
      </head>
      <body
        className="font-geist text-blax-950 dark:text-blax-200 font-medium dark:bg-[#0a0a0a]"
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
