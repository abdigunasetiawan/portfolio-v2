"use client";

import Navbar from "@/components/Navbar";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import { Analytics } from "@vercel/analytics/react";
import { useEffect } from "react";
import { ReactLenis } from "lenis/react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ProjectsPage() {
  useEffect(() => {
    AOS.init();
    window.scrollTo(0, 0); // ensure it scrolls to the top instead of retaining scroll state
  }, []);

  return (
    <ReactLenis root>
      <Navbar />
      <div className="pt-20">
        <Projects showFilter={true} />
      </div>
      <Footer />
      <Cursor />
      <Analytics />
    </ReactLenis>
  );
}
