import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Sky Tech Ltd",
  description:
    "Contact Sky Tech Ltd for web development, software, e-commerce and IT support services in Bangladesh. Get a free consultation and quote.",
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact Us"
        description="Tell us about your project or IT problem. The Sky Tech Ltd team will reply with a free consultation and a transparent quote."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
