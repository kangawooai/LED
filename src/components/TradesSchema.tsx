import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/trades`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The trades this page generates leads for.
const TRADES = [
  "Electrician",
  "Plumbing & Heating",
  "Boiler Repairs & Servicing",
  "EV Charging",
  "PAT Testing",
  "Solar Panels",
  "Locksmith",
  "Alarms",
  "CCTV",
  "Chimney Sweep",
  "Drain Clearance",
];

/**
 * Structured data (JSON-LD) for the Trades page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function TradesSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Trades Lead Generation",
        description:
          "Get more customers for your trade business. We generate leads for electricians, plumbers, locksmiths, CCTV installers, solar panel fitters, and more.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Trades Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that connect skilled tradespeople directly with customers who need them. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Trades Services",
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

  return <JsonLd schema={schema} id="trades-schema" />;
}
