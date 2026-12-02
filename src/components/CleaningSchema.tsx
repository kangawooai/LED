import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/cleaning`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The cleaning services this page generates leads for.
const SERVICES = [
  "Cleaning Services",
  "Carpet Cleaning",
  "Window Cleaning",
  "Oven Cleaning",
  "Gutter Cleaning",
  "Exterior Cleaning",
  "Roof Cleaning & Moss Removal",
  "Garden Services",
];

/**
 * Structured data (JSON-LD) for the Cleaning page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function CleaningSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Cleaning Lead Generation",
        description:
          "Get more customers for your cleaning business. We generate leads for carpet cleaning, window cleaning, oven cleaning, exterior cleaning, and more across the UK.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Cleaning Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that connect cleaning businesses directly with customers who need them. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Cleaning Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${service} Lead Generation`,
            },
          })),
        },
      },
    ],
  };

  return <JsonLd schema={schema} id="cleaning-schema" />;
}
