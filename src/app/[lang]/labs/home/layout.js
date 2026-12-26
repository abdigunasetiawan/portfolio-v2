import { Suspense } from "react";
import Hero from "@/components/Hero";
import Picker from "@/components/labs/home/Picker";
import "./home.css";

// Private comparison pages: reachable by address, not linked from the site and kept out of search results.
export const metadata = {
  title: "Homepage layouts",
  robots: { index: false, follow: false },
};

export default function HomeLabLayout({ children }) {
  return (
    <>
      <Hero />
      {children}
      <Suspense>
        <Picker />
      </Suspense>
    </>
  );
}
