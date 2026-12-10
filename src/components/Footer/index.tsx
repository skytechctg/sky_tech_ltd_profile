"use client";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import Link from "next/link";

const socialLinkClassName =
  "mr-6 text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary";

const Footer = () => {
  const year = new Date().getFullYear();
  const phoneHref = `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      <footer className="relative z-10 bg-white pt-16 dark:bg-gray-dark md:pt-20 lg:pt-24">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-5/12">
              <div className="mb-12 max-w-[360px] lg:mb-16">
                <Link href="/" className="mb-8 inline-block">
                  <span className="flex items-center gap-3">
                    <Image
                      src="/images/favicon.png"
                      alt="Sky Tech Ltd"
                      width={180}
                      height={180}
                      className="h-12 w-12 shrink-0 object-contain"
                    />
                    <span className="text-xl font-extrabold tracking-tight whitespace-nowrap text-dark dark:text-white">
                      SkyTech
                      <span className="text-primary dark:text-sky-300">
                        {" "}
                        Ltd
                      </span>
                    </span>
                  </span>
                </Link>
                <p className="mb-9 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                  {siteConfig.description}
                </p>
                <div className="flex items-center">
                  {siteConfig.socials.facebook && (
                    <a
                      href={siteConfig.socials.facebook}
                      aria-label="Sky Tech Ltd on Facebook"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialLinkClassName}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 22 22"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12.1 10.4939V7.42705C12.1 6.23984 13.085 5.27741 14.3 5.27741H16.5V2.05296L13.5135 1.84452C10.9664 1.66676 8.8 3.63781 8.8 6.13287V10.4939H5.5V13.7183H8.8V20.1667H12.1V13.7183H15.4L16.5 10.4939H12.1Z"
                          fill="currentColor"
                        />
                      </svg>
                    </a>
                  )}
                  {siteConfig.socials.linkedin && (
                    <a
                      href={siteConfig.socials.linkedin}
                      aria-label="Sky Tech Ltd on LinkedIn"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialLinkClassName}
                    >
                      <svg
                        width="17"
                        height="16"
                        viewBox="0 0 17 16"
                        className="fill-current"
                      >
                        <path d="M15.2196 0H1.99991C1.37516 0 0.875366 0.497491 0.875366 1.11936V14.3029C0.875366 14.8999 1.37516 15.4222 1.99991 15.4222H15.1696C15.7943 15.4222 16.2941 14.9247 16.2941 14.3029V1.09448C16.3441 0.497491 15.8443 0 15.2196 0ZM5.44852 13.1089H3.17444V5.7709H5.44852V13.1089ZM4.29899 4.75104C3.54929 4.75104 2.97452 4.15405 2.97452 3.43269C2.97452 2.71133 3.57428 2.11434 4.29899 2.11434C5.02369 2.11434 5.62345 2.71133 5.62345 3.43269C5.62345 4.15405 5.07367 4.75104 4.29899 4.75104ZM14.07 13.1089H11.796V9.55183C11.796 8.7061 11.771 7.58674 10.5964 7.58674C9.39693 7.58674 9.222 8.53198 9.222 9.47721V13.1089H6.94792V5.7709H9.17202V6.79076H9.19701C9.52188 6.69335 9.39693 5.8881 9.222 5.8881V13.1089H14.07Z" />
                      </svg>
                    </a>
                  )}
                  {siteConfig.socials.x && (
                    <a
                      href={siteConfig.socials.x}
                      aria-label="Sky Tech Ltd on X"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={socialLinkClassName}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  )}
                  {siteConfig.socials.youtube && (
                    <a
                      href={siteConfig.socials.youtube}
                      aria-label="Sky Tech Ltd on YouTube"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      <svg
                        width="18"
                        height="14"
                        viewBox="0 0 18 14"
                        className="fill-current"
                      >
                        <path d="M17.5058 2.07119C17.3068 1.2488 16.7099 0.609173 15.9423 0.395963C14.5778 7.26191e-08 9.0627 0 9.0627 0C9.0627 0 3.54766 7.26191e-08 2.18311 0.395963C1.41555 0.609173 0.818561 1.2488 0.619565 2.07119C0.25 3.56366 0.25 6.60953 0.25 6.60953C0.25 6.60953 0.25 9.68585 0.619565 11.1479C0.818561 11.9703 1.41555 12.8231C3.54766 13.2191 9.0627 13.2191 9.0627 13.2191C9.0627 13.2191 15.5774 13.2191 16.5842 12.8231C17.3068 12.5115 17.5058 11.1479 17.5058 11.1479C17.8754 6.60953 17.5058 2.07119 17.5058 2.07119ZM7.30016 9.44218V3.77687L11.8771 6.60953L7.30016 9.44218Z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-10 text-xl font-bold text-black dark:text-white">
                  Quick Links
                </h2>
                <ul>
                  <li>
                    <Link
                      href="/"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#services"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blog"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12 xl:w-3/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-10 text-xl font-bold text-black dark:text-white">
                  Our Services
                </h2>
                <ul>
                  <li>
                    <Link
                      href="/#services"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      Web Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#services"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      Software Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#services"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      E-commerce &amp; Business Software
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#services"
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      IT Support &amp; Maintenance
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full px-4 md:w-1/2 lg:w-3/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-10 text-xl font-bold text-black dark:text-white">
                  Contact Us
                </h2>
                <ul>
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mb-4 inline-block text-base break-all text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={phoneHref}
                      className="mb-4 inline-block text-base text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li>
                    <span className="mb-4 inline-block text-base text-body-color dark:text-body-color-dark">
                      {siteConfig.address}
                    </span>
                  </li>
                  <li>
                    <span className="inline-block text-base text-body-color dark:text-body-color-dark">
                      {siteConfig.workingHours}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-linear-to-r from-transparent via-[#D2D8E183] to-transparent dark:via-[#959CB183]"></div>
          <div className="py-8">
            <p className="text-center text-base text-body-color dark:text-white">
              © {year} Sky Tech Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
