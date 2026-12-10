import { Project } from "@/types/project";

// NOTE: Entries marked `demo: true` are placeholders.
// To showcase a real project later, just edit title / category / description /
// tags / year below (and update the gradient + monogram to match its brand).
// To use a real screenshot instead of the gradient cover, the card component
// in ./index.tsx can be extended with an `image` field.

export const projectsData: Project[] = [
  {
    id: 1,
    title: "GoGreen",
    category: "E-commerce — Organic Products",
    description:
      "GoGreen.bd is a trusted online destination for authentic organic products and quality essentials, promoting a healthier lifestyle across Bangladesh. Customers can browse and order organic products online through a simple, fast and mobile-friendly shopping experience.",
    tags: ["E-commerce", "Organic Products", "Online Shopping"],
    gradient: "linear-gradient(135deg, #16a34a 0%, #065f46 100%)",
    monogram: "GG",
    year: "2026",
    featured: true,
    url: "https://gogreen.bd/en",
    image: "https://gogreen.bd/landing-hero.png",
  },
  {
    id: 2,
    title: "ShopKart",
    category: "E-commerce Platform",
    description:
      "A complete online shopping platform with product catalogue, cart, secure checkout and order management for a retail business.",
    tags: ["E-commerce", "Payment Integration", "Admin Panel"],
    gradient: "linear-gradient(135deg, #4a6cf7 0%, #2b3f8f 100%)",
    monogram: "SK",
    year: "2025",
    demo: true,
  },
  {
    id: 3,
    title: "MediCare Plus",
    category: "Hospital Management Software",
    description:
      "Hospital management software covering patient records, appointments, billing and pharmacy in a single, reliable system.",
    tags: ["ERP", "Web Application", "Billing"],
    gradient: "linear-gradient(135deg, #0891b2 0%, #164e63 100%)",
    monogram: "M+",
    year: "2025",
    demo: true,
  },
  {
    id: 4,
    title: "EduTrack",
    category: "Education Software",
    description:
      "Institute management system for admissions, attendance, fees and results — built for schools and coaching centers.",
    tags: ["Management System", "Dashboard", "Reports"],
    gradient: "linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)",
    monogram: "ET",
    year: "2026",
    demo: true,
  },
  {
    id: 5,
    title: "FoodRush",
    category: "POS & Online Ordering",
    description:
      "Restaurant POS with billing, kitchen display and online food ordering for a growing restaurant chain.",
    tags: ["POS", "Mobile App", "Online Ordering"],
    gradient: "linear-gradient(135deg, #ea580c 0%, #7c2d12 100%)",
    monogram: "FR",
    year: "2026",
    demo: true,
  },
];

export default projectsData;
