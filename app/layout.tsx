import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";

// 🌟 Correct path for app/context/EnquiryContext
import { EnquiryProvider } from "@/app/context/EnquiryContext";
import EnquiryDrawer from "@/components/common/EnquiryDrawer";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.infinityequipspares.com"),
  title:
    "Infinity Equipments And Spares | Boom Lift, Crane & AWP Spare Parts India",
  description:
    "India's trusted supplier of Genuine OEM & Aftermarket Spare Parts for Boom Lifts, Scissor Lifts, Telehandlers & Cranes (JLG, Genie, Dingli, XCMG, Zoomlion). Fast PAN-India & global supply.",
  openGraph: {
    title:
      "Infinity Equipments And Spares | Boom Lift, Crane & AWP Spare Parts India",
    description:
      "Genuine OEM & Aftermarket Spare Parts for Boom Lifts, Scissor Lifts, Telehandlers, Spider Lifts, Cranes and Material Handling Equipment.",
    url: "https://www.infinityequipspares.com",
    siteName: "Infinity Equipments And Spares",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.infinityequipspares.com/#organization",
        name: "Infinity Equipments And Spares",
        url: "https://www.infinityequipspares.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.infinityequipspares.com/images/logo.webp",
        },
        email: "contact@infinityequipspares.com",
        telephone: "+919167867476",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+919167867476",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+919167867176",
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+919167867472",
            contactType: "technical support",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "507, V Times Square, Palm Beach Road, Sector-15, CBD Belapur",
          addressLocality: "Navi Mumbai",
          addressRegion: "Maharashtra",
          postalCode: "400614",
          addressCountry: "IN",
        },
        department: [
          {
            "@id": "https://www.infinityequipspares.com/#localbusiness",
          },
          {
            "@id": "https://www.infinityequipspares.com/#delhi-branch",
          },
        ],
      },
      {
        "@type": "HardwareStore",
        "@id": "https://www.infinityequipspares.com/#localbusiness",
        name: "Infinity Equipments And Spares - Navi Mumbai Head Office",
        image: "https://www.infinityequipspares.com/images/logo.webp",
        url: "https://www.infinityequipspares.com",
        telephone: "+919167867476",
        email: "contact@infinityequipspares.com",
        parentOrganization: {
          "@id": "https://www.infinityequipspares.com/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "507, V Times Square, Palm Beach Road, Sector-15, CBD Belapur",
          addressLocality: "Navi Mumbai",
          addressRegion: "Maharashtra",
          postalCode: "400614",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 19.0119662,
          longitude: 73.035399,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:30",
            closes: "19:00",
          },
        ],
        areaServed: {
          "@type": "Country",
          name: "India",
        },
      },
      {
        "@type": "HardwareStore",
        "@id": "https://www.infinityequipspares.com/#delhi-branch",
        name: "Infinity Equipments And Spares - Delhi Branch Office",
        image: "https://www.infinityequipspares.com/images/logo.webp",
        url: "https://www.infinityequipspares.com/contact",
        telephone: "+919167867476",
        email: "contact@infinityequipspares.com",
        parentOrganization: {
          "@id": "https://www.infinityequipspares.com/#organization",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Shop No-01, Ground Floor, Plot No-881, Khasra No-154, Pooth Khurd, Bawana",
          addressLocality: "Delhi",
          addressRegion: "Delhi",
          postalCode: "110039",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.765139,
          longitude: 77.047977,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:30",
            closes: "19:00",
          },
        ],
        areaServed: {
          "@type": "Country",
          name: "India",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://www.infinityequipspares.com/#website",
        url: "https://www.infinityequipspares.com",
        name: "Infinity Equipments And Spares",
        publisher: {
          "@id": "https://www.infinityequipspares.com/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate:
              "https://www.infinityequipspares.com/products?search={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col bg-white font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <EnquiryProvider>
          <ScrollToTop />

          <Navbar />

          <main className="flex-1">{children}</main>

          <Footer />

          <FloatingWhatsApp />

          <EnquiryDrawer />
        </EnquiryProvider>

        <Analytics />
      </body>
    </html>
  );
}