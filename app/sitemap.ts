import { MetadataRoute } from "next";
import products from "../data/products.json";
import categories from "../data/categories.json";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.infinityequipspares.com";
  const now = new Date();

  const excludedCategorySlugs = new Set([
    "used-spares",
    "liugong-parts",
    "jcb-parts",
    "xcmg-parts",
    "zoomlion-parts",
    "sany-parts",
  ]);

  const basePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/equipment-rental`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/equipment-sales`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories
    .map((category: any) => String(category["Category Slug"] || "").trim())
    .filter((slug: string) => slug && !excludedCategorySlugs.has(slug.toLowerCase()))
    .map((slug: string) => ({
      url: `${baseUrl}/products/category/${encodeURIComponent(slug)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const seenParts = new Set<string>();
  const productPages: MetadataRoute.Sitemap = [];

  for (const product of products as any[]) {
    const partKey = String(product.partNumber || product.slug || "").trim();
    if (!partKey || seenParts.has(partKey)) continue;
    seenParts.add(partKey);

    productPages.push({
      url: `${baseUrl}/products/${encodeURIComponent(partKey)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return [...basePages, ...categoryPages, ...productPages];
}
