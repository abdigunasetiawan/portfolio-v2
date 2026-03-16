"use client";

import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import Navbar from "@/components/Navbar";
import TechStack from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";

// Library
import { ReactLenis } from "lenis/react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <ReactLenis root>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects limit={6} />
        <Contact />
      </main>
      <Footer />
      <Cursor />
      <Analytics />
    </ReactLenis>
  );
}
