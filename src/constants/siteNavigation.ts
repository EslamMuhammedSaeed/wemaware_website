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
    label: "FAQ",
    href: "#faq",
  },
  // {
  //   label: "Testimonials",
  //   href: "#testimonials",
  // },
  {
    label: "Pilot Program",
    href: "#request-demo",
  },
];

export const pilotAccessHref = "#request-demo";
