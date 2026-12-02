import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/construction-and-home-improvements`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The construction and home-improvement trades this page generates leads for.
const TRADES = [
  "Plastering",
  "Scaffolding",
  "House Extensions",
  "Loft Conversions",
  "Kitchen & Bathroom Fitting",
  "Flooring",
  "Garage Doors",
  "Conservatory Roofs",
  "Insulation",
  "Damp Proofing",
  "Pointing",
  "Masonry",
  "Concrete Delivery",
  "Dry Lining",
  "Painting & Decorating",
  "Tiling",
  "Driveways",
  "Fencing",
  "Guttering",
  "Roof Repairs",
  "Asbestos Removal",
  "Demolition",
  "Artificial Grass",
  "Landscaping",
  "Property Maintenance",
  "Architectural Services",
  "Chimneys",
];

/**
 * Structured data (JSON-LD) for the Construction & Home Improvements page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function ConstructionHomeImprovementSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Construction & Home Improvement Lead Generation",
        description:
          "Get more customers for your construction or home improvement business. We generate leads for plastering, roofing, extensions, kitchens, driveways, and more.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Construction & Home Improvement Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that get homeowners contacting construction and home improvement businesses directly for quotes. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Construction & Home Improvement Services",
          itemListElement: TRADES.map((trade) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${trade} Lead Generation`,
            },
          })),
        },
      },
    ],
  };

  return <JsonLd schema={schema} id="construction-home-improvement-schema" />;
}
