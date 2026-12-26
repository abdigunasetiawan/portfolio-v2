import Icon from "./Icon";
import { logos } from "@/data/logos";

/** A technology's or network's own mark in one colour. Without a free mark (Java, Flowbite) it is plain code brackets. */
export default function BrandIcon({ name, className = "size-4" }) {
  if (!logos[name]) return <Icon name="code" className={className} />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={logos[name]} />
    </svg>
  );
}
