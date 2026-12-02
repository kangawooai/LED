import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/driving-instructor`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The types of driving tuition this page generates leads for.
const LESSON_TYPES = [
  "Manual Driving Lessons",
  "Automatic Driving Lessons",
  "Intensive Crash Courses",
  "Motorway Tuition",
  "Refresher Sessions",
];

/**
 * Structured data (JSON-LD) for the Driving Instructor page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function DrivingInstructorSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Driving Instructor Lead Generation",
        description:
          "Get more driving lesson bookings. We generate exclusive leads for driving instructors and driving schools offering manual lessons, automatic lessons, intensive crash courses, motorway tuition and refresher sessions.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Driving Instructor Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that connect driving instructors and driving schools directly with learner drivers ready to book lessons. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Driving Instructor Services",
          itemListElement: LESSON_TYPES.map((lessonType) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${lessonType} Lead Generation`,
            },
          })),
        },
      },
    ],
  };

  return <JsonLd schema={schema} id="driving-instructor-schema" />;
}
