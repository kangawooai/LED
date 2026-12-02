import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/motor-trade`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The motor trade services this page generates leads for.
const TRADES = [
  "MOT Bookings",
  "Servicing",
  "Clutch Repairs & Replacement",
  "Suspension Repairs & Replacement",
  "Brakes & Discs",
  "Cambelt Repairs & Replacement",
  "Turbo Repairs & Replacement",
  "Gearbox Repairs & Replacement",
  "Engine Recon & Rebuilds",
  "Exhausts",
  "DPF & Carbon Cleaning",
  "Remapping",
  "Tyres",
  "Wheel Repair & Alloys",
  "Bodyshop & Smart Repairs",
  "Auto Electrician",
  "Air Conditioning",
  "Electric & Hybrid Servicing",
  "Towbar Supply & Installation",
  "Vehicle Immobiliser Installation",
  "Detailing",
  "Car & Van Finance",
  "Vehicle Recovery",
  "Differentials",
  "Mobile Mechanic",
];

/**
 * Structured data (JSON-LD) for the Motor Trade page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function MotorTradeSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Motor Trade Lead Generation",
        description:
          "Get more customers for your motor trade business. We generate leads for MOT bookings, servicing, bodywork, repairs, tyres, and more across the UK.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Motor Trade Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that bring car owners directly to garages and workshops ready to book. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Motor Trade Services",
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

  return <JsonLd schema={schema} id="motor-trade-schema" />;
}
