// Single source of truth for Sky Tech Ltd information used across the site.
// The URL below is the real website domain (used for SEO/sitemap).
// Contact email: info@skytechctg.com (on the company domain).
export const siteConfig = {
  name: "Sky Tech Ltd",
  url: "https://skytechctg.com",
  tagline: "Software, Web & Mobile Apps, Cloud & AI Automation",
  description:
    "Sky Tech Ltd is a software and IT services company serving clients in Chattogram, Dhaka and across Bangladesh. We build custom software, web and mobile apps, e-commerce platforms and business software, and provide cloud infrastructure, AI automation and IT support for growing businesses.",
  email: "info@skytechctg.com",
  phone: "+880 1309-910274",
  address:
    "1558, 5th Floor, Century Tower, Access Road, Hazi Para, Agrabad, Chattogram 4100",
  workingHours: "Sat - Thu, 10:00 AM - 7:00 PM",
  managingDirector: {
    name: "Mohammad Absarul Hoque",
    role: "Managing Director",
    image: "/images/team/mohammad-absarul-hoque.jpeg",
  },
  // Leave a value empty ("") to hide that social link in the footer.
  socials: {
    facebook: "",
    linkedin: "https://www.linkedin.com/company/sky-technology-ltd",
    x: "",
    youtube: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
