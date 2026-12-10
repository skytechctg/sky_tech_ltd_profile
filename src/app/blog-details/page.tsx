import TagButton from "@/components/Blog/TagButton";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Every Business in Bangladesh Needs a Professional Website",
  description:
    "A professional website builds trust, helps customers find you on Google and works for your business 24/7. Sky Tech Ltd explains why your business needs one.",
  alternates: {
    canonical: "/blog-details",
  },
};

const paragraphClassName =
  "text-body-color mb-10 text-base leading-relaxed font-medium sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed";

const BlogDetailsPage = () => {
  return (
    <>
      <section className="pt-[150px] pb-[120px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap justify-center">
            <div className="w-full px-4 lg:w-8/12">
              <div>
                <h2 className="mb-8 text-3xl leading-tight font-bold text-black sm:text-4xl sm:leading-tight dark:text-white">
                  Why Every Business in Bangladesh Needs a Professional Website
                </h2>
                <div className="border-body-color/10 mb-10 flex flex-wrap items-center justify-between border-b pb-4 dark:border-white/10">
                  <div className="flex flex-wrap items-center">
                    <div className="mr-10 mb-5 flex items-center">
                      <div className="mr-4">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full">
                          <Image
                            src="/images/favicon.png"
                            alt="Sky Tech Ltd Team"
                            fill
                          />
                        </div>
                      </div>
                      <div className="w-full">
                        <span className="text-body-color mb-1 text-base font-medium">
                          By <span>Sky Tech Ltd Team</span>
                        </span>
                      </div>
                    </div>
                    <div className="mb-5 flex items-center">
                      <p className="text-body-color flex items-center text-base font-medium">
                        Dec 2026
                      </p>
                    </div>
                  </div>
                  <div className="mb-5">
                    <span className="bg-primary inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white">
                      Web Development
                    </span>
                  </div>
                </div>
                <div>
                  <p className={paragraphClassName}>
                    Many businesses in Bangladesh now run entirely on a Facebook
                    page. That is a good start — but when a serious customer
                    searches for your company on Google and finds no website,
                    you lose trust before the conversation even begins. A
                    professional website is often the first impression of your
                    business, and it works for you around the clock.
                  </p>
                  <div className="mb-10 w-full overflow-hidden rounded-sm">
                    <div className="relative aspect-97/60 w-full sm:aspect-97/44">
                      <Image
                        src="/images/blog/blog-details-02.jpg"
                        alt="Why every business in Bangladesh needs a professional website"
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                  <h3 className="font-xl mb-10 leading-tight font-bold text-black sm:text-2xl sm:leading-tight lg:text-xl lg:leading-tight xl:text-2xl xl:leading-tight dark:text-white">
                    What a professional website gives your business
                  </h3>
                  <ul className="text-body-color mb-10 list-inside list-disc">
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">Trust and credibility</strong>{" "}
                      — a proper website with your services, address and contact
                      details makes your business look real and reliable.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">Customers find you on Google</strong>{" "}
                      — people search for services online every day. Without a
                      website, those customers go to your competitors.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">You control your brand</strong>{" "}
                      — your prices, photos and message stay exactly as you want
                      them, without depending on a social media algorithm.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">Open 24/7</strong>{" "}
                      — customers can learn about your products, see prices and
                      contact you any time, even outside office hours.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">Professional email</strong>{" "}
                      — an address like info@yourcompany.com looks far more
                      professional than a free Gmail address in business
                      communication.
                    </li>
                  </ul>
                  <p className={paragraphClassName}>
                    A website does not have to be expensive or complicated. For
                    most small and medium businesses, a fast, mobile-friendly
                    website with clear services and a contact form is enough to
                    start getting enquiries. As the business grows, features such
                    as online ordering, payment and customer accounts can be
                    added step by step.
                  </p>
                  <p className={paragraphClassName}>
                    If you are planning a website for your business,{" "}
                    <Link href="/contact" className="text-primary underline">
                      talk to Sky Tech Ltd
                    </Link>{" "}
                    — we build websites, e-commerce stores and business software
                    for clients across Bangladesh, and we will give you a free,
                    transparent quote. You can also reach us at{" "}
                    <a href={`mailto:${siteConfig.email}`} className="text-primary underline">
                      {siteConfig.email}
                    </a>{" "}
                    or {siteConfig.phone}.
                  </p>
                  <div className="items-center justify-between sm:flex">
                    <div className="mb-5">
                      <h4 className="text-body-color mb-3 text-sm font-medium">
                        Tags :
                      </h4>
                      <div className="flex items-center">
                        <TagButton href="/blog" text="Website" />
                        <TagButton href="/blog" text="Business" />
                        <TagButton href="/blog" text="E-commerce" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetailsPage;
