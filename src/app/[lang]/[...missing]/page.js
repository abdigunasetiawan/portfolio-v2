import { notFound } from "next/navigation";

// There is nothing to prerender for an address that doesn't exist.
export const instant = false;

/** Any other address, so the "not found" page appears inside the site and in the right language. */
export default function Missing() {
  notFound();
}
