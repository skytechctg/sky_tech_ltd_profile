import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Sky Tech Ltd",
  description:
    "Learn about Sky Tech Ltd — a technology company in Bangladesh building websites, software and e-commerce solutions with reliable IT support.",
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Us"
        description="Sky Tech Ltd is a technology company in Bangladesh. We build websites, software and e-commerce solutions — and support them with reliable IT services."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
