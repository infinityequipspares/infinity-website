import type { Metadata } from "next";
import { notFound } from "next/navigation";
import machineSalesData from "@/data/machine-sales.json";
import MachineDetailClient from "./machine-detail-client";

function findMachine(machineId: string) {
  return (machineSalesData as any[]).find(
    (m: any) =>
      String(m.slug || m.Slug || "") === String(machineId) ||
      String(m.id || "") === String(machineId) ||
      String(m.ID || "") === String(machineId)
  );
}

function getMachineImages(rawMachine: any): string[] {
  const imageString = rawMachine.images || rawMachine.Images || "";
  return imageString
    .toString()
    .split(",")
    .map((img: string) => img.trim())
    .filter((img: string) => img !== "")
    .map((img: string) => `/images/machine-sales/${img}`);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const rawMachine = findMachine(id);

  if (!rawMachine) {
    return {
      title: "Equipment Not Found | Infinity Equipments And Spares",
    };
  }

  const brand = String(rawMachine.brand || rawMachine.Brand || "").trim();
  const model = String(rawMachine.model || rawMachine.Model || "Equipment").trim();
  const type = String(rawMachine.type || rawMachine.Type || "Heavy Equipment").trim();
  const year = String(rawMachine["year of manufacture"] || rawMachine.year || "").trim();
  const condition = String(rawMachine.condition || rawMachine.Condition || "Used").trim();
  const location = String(
    rawMachine["machine location"] || rawMachine.location || "Navi Mumbai, India"
  ).trim();
  const rawDesc = String(rawMachine.description || rawMachine.Description || "").trim();

  const canonicalSlug = String(
    rawMachine.slug || rawMachine.Slug || rawMachine.id || rawMachine.ID || id
  );
  const canonicalUrl = `https://www.infinityequipspares.com/equipment-sales/${encodeURIComponent(
    canonicalSlug
  )}`;

  const fullTitle = `${brand ? `${brand} ` : ""}${model}${
    year && year !== "-" ? ` (${year})` : ""
  } ${condition} ${type} For Sale | Infinity Equipments`;

  const description =
    rawDesc && rawDesc.length > 30
      ? rawDesc.replace(/\s+/g, " ").slice(0, 155)
      : `Buy ${condition} ${brand ? `${brand} ` : ""}${model} ${type}${
          year && year !== "-" ? ` (${year} model)` : ""
        } located in ${location}. Verified industrial machinery supplied across India by Infinity Equipments And Spares.`;

  const images = getMachineImages(rawMachine);
  const ogImage = images[0] || "/images/logo.webp";

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: ogImage,
          alt: `${brand ? `${brand} ` : ""}${model} ${type}`,
        },
      ],
    },
  };
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rawMachine = findMachine(id);

  if (!rawMachine) {
    notFound();
  }

  const brand = String(rawMachine.brand || rawMachine.Brand || "").trim();
  const model = String(rawMachine.model || rawMachine.Model || "Equipment").trim();
  const type = String(rawMachine.type || rawMachine.Type || "Industrial Equipment").trim();
  const condition = String(rawMachine.condition || rawMachine.Condition || "Used").trim();
  const rawPrice = rawMachine.price || rawMachine.Price || "";
  const numericPrice =
    rawPrice && !isNaN(Number(rawPrice)) && Number(rawPrice) > 0
      ? Number(rawPrice)
      : null;

  const canonicalSlug = String(
    rawMachine.slug || rawMachine.Slug || rawMachine.id || rawMachine.ID || id
  );
  const pageUrl = `https://www.infinityequipspares.com/equipment-sales/${encodeURIComponent(
    canonicalSlug
  )}`;

  const images = getMachineImages(rawMachine).map(
    (img) => `https://www.infinityequipspares.com${img}`
  );

  const itemCondition = condition.toLowerCase().includes("new")
    ? "https://schema.org/NewCondition"
    : "https://schema.org/UsedCondition";

  const productSchema: any = {
    "@type": numericPrice ? "Product" : "ProductModel",
    name: `${brand ? `${brand} ` : ""}${model}`,
    model,
    category: type,
    description:
      String(rawMachine.description || rawMachine.Description || "").trim() ||
      `${condition} ${brand ? `${brand} ` : ""}${model} ${type} available for sale across India.`,
    ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
    ...(images.length > 0 ? { image: images } : {}),
    ...(numericPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: numericPrice,
            itemCondition,
            availability: "https://schema.org/InStock",
            url: pageUrl,
            seller: {
              "@type": "Organization",
              name: "Infinity Equipments And Spares",
            },
          },
        }
      : {}),
  };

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
            name: "Equipment Sales",
            item: "https://www.infinityequipspares.com/equipment-sales",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${brand ? `${brand} ` : ""}${model}`,
            item: pageUrl,
          },
        ],
      },
      productSchema,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MachineDetailClient rawMachine={rawMachine} />
    </>
  );
}
