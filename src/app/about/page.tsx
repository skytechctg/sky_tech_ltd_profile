import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import ManagingDirector from "@/components/About/ManagingDirector";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sky Tech Ltd — a technology company in Bangladesh building websites, software and e-commerce solutions with reliable IT support.",
  alternates: {
    canonical: "/about",
  },
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Us"
        description="Sky Tech Ltd is a software and IT services company serving clients in Chattogram, Dhaka and across Bangladesh — building custom software, web and mobile apps, cloud infrastructure and AI automation."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
      <ManagingDirector />
    </>
  );
};

export default AboutPage;
