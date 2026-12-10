import { siteConfig } from "@/config/site";

const ContactInfo = () => {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <div className="shadow-three relative z-10 rounded-xs bg-white p-8 dark:bg-gray-dark sm:p-11 lg:p-8 xl:p-11">
      <h3 className="text-dark mb-4 text-2xl leading-tight font-bold dark:text-white">
        Contact Information
      </h3>
      <p className="text-body-color mb-8 text-base leading-relaxed dark:text-body-color-dark">
        Reach out to Sky Tech Ltd directly, or send us a message using the form
        and we will get back to you shortly.
      </p>
      <ul className="space-y-5">
        <li>
          <span className="text-dark block text-sm font-semibold dark:text-white">
            Email
          </span>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-body-color hover:text-primary text-base dark:text-body-color-dark dark:hover:text-primary"
          >
            {siteConfig.email}
          </a>
        </li>
        <li>
          <span className="text-dark block text-sm font-semibold dark:text-white">
            Phone
          </span>
          <a
            href={phoneHref}
            className="text-body-color hover:text-primary text-base dark:text-body-color-dark dark:hover:text-primary"
          >
            {siteConfig.phone}
          </a>
        </li>
        <li>
          <span className="text-dark block text-sm font-semibold dark:text-white">
            Office
          </span>
          <span className="text-body-color text-base dark:text-body-color-dark">
            {siteConfig.address}
          </span>
        </li>
        <li>
          <span className="text-dark block text-sm font-semibold dark:text-white">
            Working Hours
          </span>
          <span className="text-body-color text-base dark:text-body-color-dark">
            {siteConfig.workingHours}
          </span>
        </li>
      </ul>
    </div>
  );
};

export default ContactInfo;
