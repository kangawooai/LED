import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/beauty-therapy`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The types of beauty therapy this page generates leads for.
const TREATMENT_TYPES = [
  "Facial Treatments",
  "Waxing",
  "Lash Extensions",
  "Microblading",
  "Nail Treatments",
  "Holistic Beauty Therapies",
];

/**
 * Structured data (JSON-LD) for the Beauty Therapy page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function BeautyTherapySchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Beauty Therapy Lead Generation",
        description:
          "Get more beauty therapy bookings. We generate exclusive leads for beauty therapists and salons offering facial treatments, waxing, lash extensions, microblading, nail treatments and holistic beauty therapies.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Beauty Therapy Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that connect beauty therapists and salons directly with clients ready to book treatments. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Beauty Therapy Services",
          itemListElement: TREATMENT_TYPES.map((treatmentType) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${treatmentType} Lead Generation`,
            },
          })),
        },
      },
    ],
  };

  return <JsonLd schema={schema} id="beauty-therapy-schema" />;
}
