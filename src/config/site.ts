// Single source of truth for Sky Tech Ltd information used across the site.
// TODO: Replace the placeholder email below with the real
// Sky Tech Ltd email address.
export const siteConfig = {
  name: "Sky Tech Ltd",
  tagline: "Software, Web & IT Solutions",
  description:
    "Sky Tech Ltd is a technology company in Bangladesh. We build custom websites, web applications, e-commerce platforms and business software, and provide reliable IT support for growing businesses.",
  email: "info@skytechlt.com",
  phone: "+880 1309-910274",
  address:
    "1558, 5th Floor, Century Tower, Access Road, Hazi Para, Agrabad, Chattogram 4100",
  workingHours: "Sat - Thu, 10:00 AM - 7:00 PM",
  // Leave a value empty ("") to hide that social link in the footer.
  socials: {
    facebook: "",
    linkedin: "",
    x: "",
    youtube: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
