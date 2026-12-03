import JsonLd from "@/components/JsonLd";

/**
 * Structured data (JSON-LD) for the Beauty Therapy page, exactly as supplied.
 *
 * The site-wide Organisation and WebSite entities are referenced by @id rather
 * than re-defined, so the page joins the one canonical identity declared on
 * every page by GlobalSchema.
 */
export default function BeautyTherapySchema() {
  const pageUrl = "https://www.leadseveryday.co.uk/beauty-therapy";

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Beauty Therapy Lead Generation | Leads Everyday",
        description:
          "Generate more beauty therapy bookings with exclusive leads. Leads Everyday helps beauty therapists across the UK attract new clients through bespoke landing pages and targeted Google Ads campaigns.",
        isPartOf: {
          "@id": "https://www.leadseveryday.co.uk/#website",
        },
        about: {
          "@id": "https://www.leadseveryday.co.uk/#organization",
        },
        mainEntity: {
          "@id": `${pageUrl}#service`,
        },
        inLanguage: "en-GB",
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Beauty Therapy Lead Generation",
        serviceType: "Lead Generation for Beauty Therapists and Beauty Businesses",
        url: pageUrl,
        description:
          "Leads Everyday provides exclusive lead generation services for beauty therapists and beauty businesses across the United Kingdom. Through bespoke landing pages and targeted Google Ads campaigns, the company connects beauty professionals with potential clients actively searching for beauty treatments. Leads are delivered directly to the relevant business and are not shared with competing providers.",
        provider: {
          "@id": "https://www.leadseveryday.co.uk/#organization",
        },
        areaServed: {
          "@type": "Country",
          name: "United Kingdom",
        },
        audience: {
          "@type": "BusinessAudience",
          audienceType:
            "Independent beauty therapists, beauty salons and specialist beauty treatment businesses",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Beauty Therapy Services Covered",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Facial Treatments",
                description: "Lead generation for beauty professionals offering facial treatments.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Waxing Services",
                description: "Lead generation for beauty therapists providing professional waxing treatments.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Lash Extensions",
                description: "Lead generation for beauty professionals offering eyelash extension treatments.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Microblading",
                description: "Lead generation for beauty professionals providing microblading treatments.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Nail Treatments",
                description: "Lead generation for nail technicians and beauty businesses offering nail treatments.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Holistic Beauty Therapies",
                description: "Lead generation for beauty professionals offering holistic beauty therapies.",
              },
            },
          ],
        },
      },
    ],
  };

  return <JsonLd schema={data} id="beauty-therapy-schema" />;
}
