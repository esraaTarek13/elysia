/**
 * Temporary static list. Will be replaced by data from Strapi
 * (names come translated from the backend). `slug` is the link
 * between this list and the future Strapi entries.
 */
export const SERVICES = [
  { slug: "international-repatriation", name: "International Repatriation" },
  { slug: "embalming-preservation", name: "Embalming & Preservation Services" },
  { slug: "caskets-urns", name: "Selection of Caskets & Urns" },
  { slug: "cremation", name: "Cremation Services" },
  { slug: "funeral-arrangements", name: "Funeral Arrangements & Logistics" },
  { slug: "flowers-tributes", name: "Flowers & Memorial Tributes" },
  { slug: "pre-planning-emergency-support", name: "Pre-Planning & Emergency Support" },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];

export function getServicePath(slug: ServiceSlug) {
  return `/services/${slug}`;
}