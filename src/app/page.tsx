import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import ManagingDirector from "@/components/About/ManagingDirector";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import { siteConfig } from "@/config/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Sky Tech Ltd | Web, Software & IT Services in Bangladesh",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <AboutSectionOne />
      <AboutSectionTwo />
      <ManagingDirector />
      <Projects />
      <Faq />
      <Contact />
    </>
  );
}
