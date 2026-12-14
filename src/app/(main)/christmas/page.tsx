import type { Metadata } from "next";
import Christmas from "./_client";

const description =
  "Our Christmas offer for tradespeople: up to 25% extra lead credit. The more you spend, the more we give.";

export const metadata: Metadata = {
  title: "Christmas Offer – Up to 25% Extra Lead Credit",
  description,
  alternates: { canonical: "/christmas" },
  openGraph: {
    title: "Christmas Offer – Up to 25% Extra Lead Credit | Leads Everyday",
    description: "The More You Spend. The More We Give.",
    url: "/christmas",
    siteName: "Leads Everyday",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/hero.webp",
        width: 1200,
        height: 630,
        alt: "Leads Everyday Christmas offer: up to 25% extra lead credit",
      },
    ],
  },
};

export default function ChristmasPage() {
  return <Christmas />;
}
