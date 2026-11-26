export const PAGE_ROUTES = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "store", href: "/store" },
  { key: "internationalTransport", href: "/international-transport" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
] as const;

export type RouteKey = (typeof PAGE_ROUTES)[number]["key"];
