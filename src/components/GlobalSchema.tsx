import JsonLd from "@/components/JsonLd";

const SITE = "https://www.leadseveryday.co.uk";

// Public social profiles, used as the Organisation's sameAs links so search
// engines can reconcile this site with the business's other online presences.
const SAME_AS = [
  "https://www.facebook.com/leadseveryday.co.uk/",
  "https://x.com/LeadsEverydayUK",
  "https://www.instagram.com/leadseveryday/",
  "https://www.youtube.com/@LeadsEveryDayLtd",
  "https://www.linkedin.com/company/8832153/",
];

/**
 * Site-wide structured data (JSON-LD): the Organisation and WebSite entities.
 *
 * These are the canonical, global entities for the whole site. They are
 * defined ONCE here (on the homepage) and referenced by @id everywhere else
 * — e.g. the Construction & Home Improvements page links to
 * `${SITE}/#organization` and `${SITE}/#website` rather than re-declaring them,
 * so the entire site resolves to a single identity with no duplication.
 *
 * Server component: the JSON is serialised into the initial HTML.
 */
export default function GlobalSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "Leads Everyday",
        url: SITE,
        description:
          "Lead generation for UK trades and services. We build landing pages and run targeted ads so tradespeople get a steady flow of unique, high-quality leads.",
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE}/#logo`,
          url: `${SITE}/led_logo_black_green.png`,
          contentUrl: `${SITE}/led_logo_black_green.png`,
          width: 1139,
          height: 132,
          caption: "Leads Everyday",
        },
        image: { "@id": `${SITE}/#logo` },
        sameAs: SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "Leads Everyday",
        description:
          "Get more leads for your business, every single day. Landing pages and targeted ads for tradespeople across 60+ industries.",
        publisher: { "@id": `${SITE}/#organization` },
        inLanguage: "en-GB",
      },
    ],
  };

  return <JsonLd schema={schema} id="global-schema" />;
}
