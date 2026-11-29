import type { Metadata } from "next";
import blogs from "../../../data/blogs.json";
import { notFound } from "next/navigation";
import Link from "next/link";
import BlogInteraction from "../../../components/BlogInteraction";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return { title: "Post Not Found | Infinity Equipments And Spares" };
  }

  const canonicalUrl = `https://www.infinityequipspares.com/blog/${encodeURIComponent(
    blog.slug
  )}`;
  const imageUrl = blog.image
    ? blog.image.startsWith("http")
      ? blog.image
      : `https://www.infinityequipspares.com${blog.image}`
    : "https://www.infinityequipspares.com/images/logo.webp";

  return {
    title: `${blog.title} | Infinity Equipments And Spares`,
    description: blog.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url: canonicalUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      type: "article",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const pageUrl = `https://www.infinityequipspares.com/blog/${encodeURIComponent(
    blog.slug
  )}`;
  const imageUrl = blog.image
    ? blog.image.startsWith("http")
      ? blog.image
      : `https://www.infinityequipspares.com${blog.image}`
    : "https://www.infinityequipspares.com/images/logo.webp";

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
            name: "Blog",
            item: "https://www.infinityequipspares.com/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: blog.title,
        description: blog.excerpt,
        image: imageUrl,
        url: pageUrl,
        ...(blog.date ? { datePublished: blog.date } : {}),
        author: {
          "@type": "Organization",
          name: "Infinity Equipments And Spares",
          url: "https://www.infinityequipspares.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Infinity Equipments And Spares",
          logo: {
            "@type": "ImageObject",
            url: "https://www.infinityequipspares.com/images/logo.webp",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        
        <Link 
          href="/blog" 
          className="inline-flex items-center text-red-600 hover:text-red-800 font-bold mb-6 transition-colors hover:-translate-x-1 text-sm"
        >
          <span className="mr-2">←</span> Back to Blogs
        </Link>

        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-gray-100">
          
          {blog.image && (
            <div className="w-full mb-8 rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
              <img 
                src={blog.image} 
                alt={blog.title} 
                className="w-full h-auto max-h-[350px] md:max-h-[500px] object-contain"
              />
            </div>
          )}

          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900 leading-tight">{blog.title}</h1>
          <p className="text-gray-500 mb-8 border-b pb-4 font-medium text-sm">Published on {blog.date}</p>
          
          {/* Smart Renderer: Supports both Legacy Text and New HTML for SEO */}
          <div className="text-gray-800 leading-relaxed text-base md:text-lg space-y-6">
            {blog.content.includes("<") ? (
              <div dangerouslySetInnerHTML={{ __html: blog.content }} className="space-y-4" />
            ) : (
              blog.content.split("\n").map((paragraph: string, index: number) => (
                <p key={index}>{paragraph}</p>
              ))
            )}
          </div>

          {/* Share, Like and Comment Section */}
          <BlogInteraction slug={blog.slug} title={blog.title} />

        </div>
      </div>
    </>
  );
}
