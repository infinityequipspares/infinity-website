import type { Metadata } from "next";
import ProductsClient from "./products-client";

export const metadata: Metadata = {
  title:
    "Spare Parts Catalogue | Boom Lift, Scissor Lift & Crane Parts India | Infinity Equipments",
  description:
    "Browse genuine OEM & aftermarket spare parts for JLG, Genie, Dingli, Haulotte, XCMG, Zoomlion & Skyjack boom lifts, scissor lifts, telehandlers & cranes. Search by part number for fast PAN-India supply.",
  alternates: {
    canonical: "https://www.infinityequipspares.com/products",
  },
  openGraph: {
    title:
      "Spare Parts Catalogue | Boom Lift, Scissor Lift & Crane Parts India",
    description:
      "Search genuine OEM & aftermarket spare parts by part number, brand or category. Fast PAN-India & global dispatch.",
    url: "https://www.infinityequipspares.com/products",
    type: "website",
  },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.infinityequipspares.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: "https://www.infinityequipspares.com/products",
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "Genuine, OEM & Aftermarket Spare Parts Catalogue",
        url: "https://www.infinityequipspares.com/products",
        description:
          "Complete catalogue of genuine OEM and aftermarket spare parts for boom lifts, scissor lifts, telehandlers, cranes and material handling equipment.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductsClient />
    </>
  );
}
