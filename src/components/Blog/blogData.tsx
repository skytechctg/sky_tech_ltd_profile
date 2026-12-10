import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Why Every Business in Bangladesh Needs a Professional Website",
    paragraph:
      "A professional website builds trust, helps customers find you on Google and works for your business 24/7. Here is why every Bangladeshi business needs one — and what to look for when you build it.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "Sky Tech Ltd Team",
      image: "/images/favicon.png",
      designation: "Sky Tech Ltd",
    },
    tags: ["website"],
    publishDate: "Dec 2026",
  },
  {
    id: 2,
    title: "E-commerce Website vs Social Media Page: Which Is Better?",
    paragraph:
      "Selling through a Facebook page is easy to start, but it has limits. We compare a social media page with your own e-commerce website so you can decide what your business really needs.",
    image: "/images/blog/blog-02.jpg",
    author: {
      name: "Sky Tech Ltd Team",
      image: "/images/favicon.png",
      designation: "Sky Tech Ltd",
    },
    tags: ["e-commerce"],
    publishDate: "Dec 2026",
  },
  {
    id: 3,
    title: "5 Signs Your Business Needs Custom Software (ERP / POS)",
    paragraph:
      "Spreadsheets and manual registers break down as a business grows. If these five signs sound familiar, custom ERP or POS software can save you time, money and headaches.",
    image: "/images/blog/blog-03.jpg",
    author: {
      name: "Sky Tech Ltd Team",
      image: "/images/favicon.png",
      designation: "Sky Tech Ltd",
    },
    tags: ["software"],
    publishDate: "Nov 2026",
  },
];
export default blogData;
