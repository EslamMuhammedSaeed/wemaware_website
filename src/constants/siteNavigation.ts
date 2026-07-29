export interface SiteNavigationLink {
  label: string;
  href: string;
}

export const siteNavigationLinks: SiteNavigationLink[] = [
  {
    label: "Product",
    href: "#product-overview",
  },
  {
    label: "Solutions",
    href: "#solution",
  },
  {
    label: "Products & Pricing",
    href: "#products-pricing",
  },
  {
    label: "How It Works",
    href: "#how-it-works",
  },
  {
    label: "Pilot Program",
    href: "#request-demo",
  },
  {
    label: "FAQ",
    href: "#faq",
  },
];

export const pilotAccessHref = "#request-demo";
