import { Project } from "@/types/project";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "../Common/SectionTitle";
import projectsData from "./projectsData";

const Cover = ({ project }: { project: Project }) => (
  <div
    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden"
    style={project.image ? undefined : { background: project.gradient }}
    aria-hidden={!project.image}
  >
    {project.image ? (
      <Image
        src={project.image}
        alt={`${project.title} — ${project.category} project by Sky Tech Ltd`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
        className="object-cover"
      />
    ) : (
      <>
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full border border-white/20" />
        <div className="absolute -bottom-14 -left-8 h-44 w-44 rounded-full border border-white/15" />
        <span className="text-6xl font-extrabold tracking-tight text-white/90">
          {project.monogram}
        </span>
      </>
    )}
    {project.demo && (
      <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-black/35 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        Demo
      </span>
    )}
    <span className="absolute bottom-4 left-4 inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
      {project.category}
    </span>
  </div>
);

const Tags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <span
        key={tag}
        className="text-primary dark:text-sky-300 bg-primary/10 rounded-full px-3 py-1 text-xs font-semibold"
      >
        {tag}
      </span>
    ))}
  </div>
);

const FeaturedProject = ({ project }: { project: Project }) => (
  <div className="shadow-one dark:bg-dark mb-12 overflow-hidden rounded-sm bg-white lg:flex dark:shadow-gray-dark">
    <div className="lg:w-1/2 [&>*]:h-full [&>*]:aspect-auto [&>*]:min-h-[280px]">
      <Cover project={project} />
    </div>
    <div className="p-8 sm:p-10 lg:w-1/2">
      <span className="bg-primary mb-5 inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold text-white">
        Featured Project
      </span>
      <h3 className="text-dark mb-1 text-3xl font-bold dark:text-white">
        {project.title}
      </h3>
      <p className="text-body-color mb-5 text-sm font-medium">
        {project.category} · {project.year}
      </p>
      <p className="text-body-color mb-7 text-base leading-relaxed dark:text-body-color-dark">
        {project.description}
      </p>
      <Tags tags={project.tags} />
      <div className="mt-8 flex flex-wrap gap-4">
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary/90 inline-flex items-center gap-2 rounded-xs px-8 py-3.5 text-base font-semibold text-white duration-300"
          >
            Visit Live Website
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </a>
        )}
        <Link
          href="/contact"
          className="border-primary text-primary hover:bg-primary/5 inline-flex rounded-xs border px-8 py-3.5 text-base font-semibold duration-300 dark:text-sky-300"
        >
          Start a Similar Project
        </Link>
      </div>
    </div>
  </div>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <div className="shadow-one hover:shadow-two dark:bg-dark group overflow-hidden rounded-sm bg-white duration-300 dark:shadow-gray-dark">
    <Cover project={project} />
    <div className="p-6 sm:p-7">
      <h3 className="text-dark group-hover:text-primary mb-2 text-xl font-bold dark:text-white dark:group-hover:text-primary">
        {project.title}
      </h3>
      <p className="text-body-color dark:text-body-color-dark mb-5 text-sm leading-relaxed">
        {project.description}
      </p>
      <div className="mb-5 flex items-center justify-between">
        <Tags tags={project.tags} />
      </div>
      <p className="text-body-color border-body-color/10 border-t pt-4 text-xs font-semibold dark:border-white/10">
        {project.year}
      </p>
    </div>
  </div>
);

const Projects = () => {
  const featured = projectsData.find((project) => project.featured);
  const others = projectsData.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      className="bg-gray-light dark:bg-bg-color-dark py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <SectionTitle
          title="Our Projects"
          paragraph="A selection of our work — from sustainability platforms to e-commerce and business software. Your project could be next."
          center
        />

        {featured && <FeaturedProject project={featured} />}

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
