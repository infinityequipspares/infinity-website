import type { Metadata } from "next";
import { Suspense } from "react";
import categories from "@/data/categories.json";
import products from "@/data/products.json";
import { notFound } from "next/navigation";
import CategoryClientWrapper from "./category-client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const category: any = categories.find(
    (item: any) => item["Category Slug"] === slug
  );

  if (!category) {
    return {
      title: "Category Not Found | Infinity Equipments And Spares",
    };
  }

  const categoryName = String(category["Category Name"] || "").trim();
  const categoryImage = category["Category Image"]
    ? `/images/categories/${category["Category Image"]}`
    : "/images/logo.webp";

  const canonicalUrl = `https://www.infinityequipspares.com/products/category/${encodeURIComponent(
    slug
  )}`;

  const seoTitle = `${categoryName} Spare Parts for Boom Lifts, Cranes & AWP | Infinity Equipments`;
  const seoDescription = `Shop genuine OEM & aftermarket ${categoryName} spare parts for JLG, Genie, Dingli, Haulotte, XCMG & Zoomlion boom lifts, scissor lifts, telehandlers & cranes. Fast PAN-India & global dispatch.`;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: canonicalUrl,
      images: [
        {
          url: categoryImage,
          alt: `${categoryName} Spare Parts - Infinity Equipments And Spares`,
        },
      ],
    },
  };
}

// Skeleton Loading
function CategorySkeletonFallback() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-6 md:py-10 animate-pulse">
      <div className="mb-4 h-4 w-48 rounded bg-slate-200 md:mb-8"></div>
      <div className="mb-8 flex flex-col items-center text-center md:mb-14">
        <div className="mb-2 h-4 w-24 rounded bg-slate-200"></div>
        <div className="mb-2 h-10 w-64 rounded bg-slate-200 md:mb-4 md:h-14 md:w-96"></div>
        <div className="mb-4 h-4 w-3/4 max-w-2xl rounded bg-slate-200"></div>
        <div className="mt-3 flex w-full max-w-2xl flex-col items-center justify-center gap-3 md:mt-5 md:flex-row">
          <div className="h-10 w-32 rounded-lg bg-slate-200"></div>
          <div className="h-10 w-full rounded-lg bg-slate-200 md:w-64"></div>
        </div>
      </div>
      {/* YAHAN BHI xl:grid-cols-6 KIYA HAI */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="flex h-[320px] w-full flex-col justify-between rounded-xl border border-slate-200 bg-[#fbfbfb] p-3 shadow-sm sm:h-[360px] sm:p-4"
          >
            <div className="mb-4 h-32 w-full rounded-lg bg-slate-200 sm:h-40 md:h-48"></div>
            <div className="mb-2 h-4 w-3/4 rounded bg-slate-200"></div>
            <div className="mb-4 h-3 w-1/2 rounded bg-slate-200"></div>
            <div className="mt-auto h-8 w-full rounded-md bg-slate-200"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Main Page (Server Component)
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category: any = categories.find(
    (item: any) => item["Category Slug"] === slug
  );

  if (!category) {
    notFound();
  }

  const initialFilteredProducts = products.filter(
    (item: any) =>
      String(item.category || "").toLowerCase() ===
      String(category["Category Name"]).toLowerCase()
  );

  const categoryName = String(category["Category Name"] || "").trim();
  const categoryUrl = `https://www.infinityequipspares.com/products/category/${encodeURIComponent(
    slug
  )}`;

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
          {
            "@type": "ListItem",
            position: 3,
            name: categoryName,
            item: categoryUrl,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: `${categoryName} Spare Parts`,
        url: categoryUrl,
        description: `Genuine OEM & aftermarket ${categoryName} spare parts for boom lifts, scissor lifts, telehandlers and cranes supplied by Infinity Equipments And Spares.`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<CategorySkeletonFallback />}>
        <CategoryClientWrapper
          category={category}
          initialProducts={initialFilteredProducts}
        />
      </Suspense>
    </>
  );
}
