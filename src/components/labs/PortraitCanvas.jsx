"use client";

import { usePortraitCanvas } from "@/components/portrait/usePortraitCanvas";
import { treatments } from "./treatments";

export default function PortraitCanvas({ treatment, className }) {
  const ref = usePortraitCanvas(treatments[treatment]);
  return <canvas ref={ref} role="img" aria-label="Portrait of Abdi Guna Setiawan" className={`block ${className}`} />;
}
