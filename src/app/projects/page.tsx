import Breadcrumb from "@/components/Common/Breadcrumb";
import Projects from "@/components/Projects";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured work by Sky Tech Ltd — including GoGreen.bd, an organic e-commerce platform for healthier living in Bangladesh, plus business software and IT solutions for clients in Bangladesh and beyond.",
  alternates: {
    canonical: "/projects",
  },
};

const ProjectsPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Our Projects"
        description="Showcase of work by Sky Tech Ltd — featured projects, e-commerce platforms, business software and IT solutions delivered for clients."
      />
      <Projects />
    </>
  );
};

export default ProjectsPage;
