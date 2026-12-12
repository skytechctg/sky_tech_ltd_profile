import { siteConfig } from "@/config/site";
import HighlightedText from "@/components/Common/HighlightedText";
import SectionTitle from "../Common/SectionTitle";

const faqs = [
  {
    question: "What does Sky Tech Ltd do?",
    answer:
      "Sky Tech Ltd is a software and IT services company serving clients in Chattogram, Dhaka and across Bangladesh. We build custom software, web and mobile apps, e-commerce platforms and business software (such as ERP and POS systems), and provide cloud infrastructure, AI automation, IT support and maintenance for growing businesses.",
  },
  {
    question: "Where is Sky Tech Ltd located?",
    answer: `${siteConfig.address}. We serve clients across Bangladesh.`,
  },
  {
    question: "How can I contact Sky Tech Ltd?",
    answer: `You can call us at ${siteConfig.phone}, email us at ${siteConfig.email}, or visit our office during working hours (${siteConfig.workingHours}). You can also send a message through our contact page.`,
  },
  {
    question:
      "Does Sky Tech Ltd build e-commerce websites and business software?",
    answer:
      "Yes. We design and develop e-commerce websites with product, order and payment management, as well as business software such as POS, inventory, ERP and HRM systems tailored to how your business works.",
  },
  {
    question: "How can I get a quote for my project?",
    answer:
      "Every project is different, so we start with a free consultation to understand your requirements. Contact us through our contact page and we will reply with a transparent quote — with no obligation.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const Faq = () => {
  return (
    <section id="faq" className="py-16 md:py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container">
        <SectionTitle
          title="Frequently Asked Questions"
          paragraph="Everything you need to know about Sky Tech Ltd and our services."
          center
        />

        <div className="mx-auto max-w-[800px] space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group shadow-one dark:bg-dark rounded-sm bg-white px-6 dark:shadow-gray-dark"
            >
              <summary className="text-dark flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold sm:text-lg dark:text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="text-primary flex h-8 w-8 shrink-0 items-center justify-center text-2xl leading-none font-light transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="text-body-color border-body-color/10 border-t pt-4 pb-6 text-base leading-relaxed dark:border-white/10 dark:text-body-color-dark">
                <HighlightedText text={faq.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
