import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/other-industries`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The industries this page generates leads for.
const SERVICES = [
  "Beauty Therapy",
  "Teeth Whitening",
  "Tattoo Removals",
  "Opticians",
  "Solicitors",
  "Driving Instructor",
  "Taxi and Airport Transfers",
  "Line Marking",
  "Skip Hire",
  "Grab Hire",
  "Waste Clearance",
  "House and Garage Clearance",
  "Removals",
  "Plant Hire",
  "Pest Control",
  "Tree Surgeon",
];

/**
 * Structured data (JSON-LD) for the Other Industries page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function OtherIndustriesSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Other Industries Lead Generation",
        description:
          "Lead generation for every industry. From beauty and legal to logistics and pest control, we build bespoke campaigns to deliver customers to your business.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Other Industries Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that connect businesses across beauty, legal, driving, logistics, waste management, removals, pest control and tree surgery directly with the customers who need them. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Other Industries",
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

  return <JsonLd schema={schema} id="other-industries-schema" />;
}
