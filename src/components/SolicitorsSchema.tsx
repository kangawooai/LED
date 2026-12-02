import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";
const PAGE = `${SITE}/solicitors`;

// @id references to the site-wide Organisation and WebSite entities, linked
// rather than duplicated so the whole site resolves to one canonical identity.
const ORGANISATION = { "@id": `${SITE}/#organization` };
const WEBSITE = { "@id": `${SITE}/#website` };

// The areas of law this page generates leads for.
const SPECIALISMS = [
  "Conveyancing",
  "Family Law",
  "Personal Injury",
  "Wills & Probate",
  "Commercial Litigation",
];

/**
 * Structured data (JSON-LD) for the Solicitors page.
 *
 * Emits a @graph describing the page (WebPage) and the lead-generation service
 * (Service) offered on it. The site-wide Organisation and WebSite entities are
 * referenced by @id rather than re-defined, so there is no duplication.
 */
export default function SolicitorsSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE}#webpage`,
        url: PAGE,
        name: "Solicitor Lead Generation",
        description:
          "Get more clients for your legal practice. We generate exclusive leads for solicitors and law firms specialising in conveyancing, family law, personal injury, wills and probate, and commercial litigation.",
        isPartOf: WEBSITE,
        about: ORGANISATION,
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "Solicitor Lead Generation",
        serviceType: "Lead Generation",
        description:
          "Bespoke landing pages and targeted Google Ads that connect solicitors and law firms directly with clients who need expert legal advice and representation. No commission, just results.",
        provider: ORGANISATION,
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        mainEntityOfPage: { "@id": `${PAGE}#webpage` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Solicitor Services",
          itemListElement: SPECIALISMS.map((specialism) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${specialism} Lead Generation`,
            },
          })),
        },
      },
    ],
  };

  return <JsonLd schema={schema} id="solicitors-schema" />;
}
