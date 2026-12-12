import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";

const ManagingDirector = () => {
  const { managingDirector } = siteConfig;

  return (
    <section id="md" className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="shadow-one dark:bg-dark mx-auto grid max-w-5xl overflow-hidden rounded-sm bg-white md:grid-cols-[40%_60%] dark:shadow-gray-dark">
          <div className="relative aspect-[4/5] min-h-[320px] md:aspect-auto md:h-full">
            <Image
              src={managingDirector.image}
              alt={`${managingDirector.name}, ${managingDirector.role} of Sky Tech Ltd`}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="text-primary mb-3 text-sm font-bold tracking-[0.25em] uppercase">
              Meet Our Leader
            </p>
            <h2 className="text-dark mb-1 text-3xl font-bold dark:text-white">
              {managingDirector.name}
            </h2>
            <p className="text-primary mb-6 text-base font-semibold">
              {managingDirector.role}, Sky Tech Ltd
            </p>

            {/* TODO: Replace with the Managing Director's own message. */}
            <blockquote className="border-primary border-l-4 pl-5">
              <p className="text-body-color text-base leading-relaxed italic sm:text-lg dark:text-body-color-dark">
                Welcome to Sky Tech Ltd. We believe technology should make
                business simpler, faster and more reliable. Our commitment is
                to deliver quality software, honest guidance and long-term
                support to every client — so together we can build something
                that lasts.
              </p>
            </blockquote>

            <div className="mt-9">
              <Link
                href="/contact"
                className="bg-primary hover:bg-primary/90 inline-flex rounded-xs px-8 py-3.5 text-base font-semibold text-white duration-300"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagingDirector;
