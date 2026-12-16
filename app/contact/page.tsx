import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Wrench } from "lucide-react";
import InquiryForm from "@/components/common/InquiryForm";
import LocationMap from "@/components/common/LocationMap";

export const metadata: Metadata = {
  title:
    "Contact Us | Boom Lift, Scissor Lift & Crane Spare Parts Supplier Navi Mumbai & Delhi | Infinity Equipments",
  description:
    "Contact Infinity Equipments And Spares (Head Office: CBD Belapur, Navi Mumbai | Branch Office: Bawana, Delhi) for genuine OEM & aftermarket spare parts for JLG, Genie, Dingli, Haulotte, XCMG & Zoomlion boom lifts, scissor lifts & cranes. Fast PAN-India dispatch.",
  alternates: {
    canonical: "https://www.infinityequipspares.com/contact",
  },
  openGraph: {
    title:
      "Contact Us | Boom Lift, Scissor Lift & Crane Spare Parts Supplier Navi Mumbai & Delhi",
    description:
      "Get quick quotes and technical support from our Navi Mumbai head office and Delhi branch office for boom lift, scissor lift, telehandler, and crane spare parts across India.",
    url: "https://www.infinityequipspares.com/contact",
    type: "website",
  },
};

export default function ContactPage() {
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
            name: "Contact",
            item: "https://www.infinityequipspares.com/contact",
          },
        ],
      },
      {
        "@type": "ContactPage",
        name: "Contact Infinity Equipments And Spares",
        url: "https://www.infinityequipspares.com/contact",
        description:
          "Contact Infinity Equipments And Spares in Navi Mumbai and Delhi for boom lift, scissor lift, telehandler, and crane spare parts quotations and technical support.",
      },
      {
        "@type": "Organization",
        name: "Infinity Equipments And Spares",
        url: "https://www.infinityequipspares.com",
        email: "contact@infinityequipspares.com",
        telephone: "+91-9167867476",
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
            "@type": "LocalBusiness",
            name: "Infinity Equipments And Spares - Delhi Branch Office",
            telephone: "+91-9167867476",
            email: "contact@infinityequipspares.com",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "Shop No-01, Ground Floor, Plot No-881, Khasra No-154, Pooth Khurd, Bawana",
              addressLocality: "Delhi",
              addressRegion: "Delhi",
              postalCode: "110039",
              addressCountry: "IN",
            },
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of machinery do you supply spare parts for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We specialize in supplying high-quality OEM and aftermarket spare parts for Cranes, Aerial Work Platforms (AWPs), including Boom Lifts, Scissor Lifts, Telehandlers, and Spider Lifts across major brands like JLG, Genie, Skyjack, Sinoboom, JCB, Liugong, Sany, XCMG & Zoomlion.",
            },
          },
          {
            "@type": "Question",
            name: "How can I ensure a spare part is exactly compatible with my machine?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "To guarantee exact fitment, simply share your machine's brand, model, year of manufacture, and the part number. Our technical team cross-references these details in our database to ensure 100% compatibility before giving you a quote.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide genuine OEM parts or aftermarket alternatives?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We offer both options based on your requirement. You can choose genuine OEM parts for factory-spec reliability, or our premium aftermarket parts that deliver excellent performance and durability at a highly competitive price.",
            },
          },
          {
            "@type": "Question",
            name: "What is your standard shipping process and delivery timeframe?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We provide fast PAN India dispatch to minimize your machine downtime. Most standard parts are shipped within 24 hours of order confirmation via trusted logistics partners, ensuring safe and timely delivery to your site.",
            },
          },
          {
            "@type": "Question",
            name: "I have a faulty component but cannot find the part number. Can you assist?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Absolutely! Our technical support team is here to help. Just send us a clear photograph of the faulty component and your machine's data plate on WhatsApp, and our experts will quickly identify the correct part for you.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="antialiased bg-white overflow-hidden min-h-screen">
        {/* 1. Consistent Hero Section */}
        <div className="mx-auto max-w-[1360px] px-3.5 pt-6 pb-12 sm:px-4 sm:pt-12 sm:pb-16 lg:px-6">
          <div className="text-center mb-7 sm:mb-14 flex flex-col items-center">
            <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 sm:px-4 sm:py-1.5 text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-red-700 ring-1 ring-inset ring-red-600/20 mb-3 sm:mb-5 transition-all hover:bg-red-100 cursor-default">
              CONTACT INFINITY EQUIPMENTS AND SPARES
            </span>

            <h1 className="text-[26px] sm:text-4xl lg:text-[54px] xl:text-[60px] font-extrabold text-gray-900 tracking-tight leading-tight mx-auto w-full mb-3 sm:mb-5">
              Let&apos;s Get Your Machine{" "}
              <span className="text-red-600">Back To Work</span>
            </h1>

            <p className="mx-auto text-[13.5px] sm:text-[15px] md:text-base leading-relaxed text-gray-500 max-w-3xl opacity-90">
              Need Genuine or Premium Aftermarket Spare Parts for Boom Lifts,
              Scissor Lifts, Telehandlers, Spider Lifts, Vertical Lifts, Cranes
              and Material Handling Equipment? Our experienced team is ready to
              assist you with genuine and premium aftermarket solutions across
              India.
            </p>
          </div>

          {/* 2. Grid Layout */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
            {/* === LEFT COLUMN === */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:gap-8">
              <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-8 transition-shadow duration-300 hover:shadow-md">
                <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900">
                  Contact Information
                </h2>

                <div className="flex flex-grow flex-col gap-3 sm:gap-4">
                  {/* Phone Numbers */}
                  <div className="flex flex-col rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 sm:p-5 hover:border-red-100 transition-colors">
                    <h3 className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-red-600">
                      <Phone className="h-3.5 w-3.5" />
                      Phone Numbers
                    </h3>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      <a
                        href="tel:+919167867476"
                        className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 text-[13px] sm:text-[13.5px] font-semibold text-gray-800 ring-1 ring-inset ring-gray-200/80 transition-colors hover:text-red-600 hover:ring-red-200"
                      >
                        +91 916 786 7476
                      </a>
                      <a
                        href="tel:+919167867176"
                        className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 text-[13px] sm:text-[13.5px] font-semibold text-gray-800 ring-1 ring-inset ring-gray-200/80 transition-colors hover:text-red-600 hover:ring-red-200"
                      >
                        +91 916 786 7176
                      </a>
                      <a
                        href="tel:+919167867472"
                        className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 text-[13px] sm:text-[13.5px] font-semibold text-gray-800 ring-1 ring-inset ring-gray-200/80 transition-colors hover:text-red-600 hover:ring-red-200"
                      >
                        +91 916 786 7472
                      </a>
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 sm:p-5 hover:border-red-100 transition-colors">
                    <h3 className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-red-600">
                      <Mail className="h-3.5 w-3.5" />
                      Email Address
                    </h3>
                    <a
                      href="mailto:contact@infinityequipspares.com"
                      className="break-all text-[13.5px] sm:text-[14px] font-semibold text-gray-800 transition-colors hover:text-red-600"
                    >
                      contact@infinityequipspares.com
                    </a>
                  </div>

                  {/* Office Addresses - Flush Equal-Height 2-Column Grid */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 items-stretch">
                    {/* Head Office (Navi Mumbai) */}
                    <div className="flex h-full flex-col rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 sm:p-4 hover:border-red-100 transition-colors">
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                        <h3 className="flex items-center gap-1.5 whitespace-nowrap text-[10.5px] font-bold uppercase tracking-wider text-red-600">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          Head Office
                        </h3>
                        <span className="whitespace-nowrap rounded-md bg-white px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-gray-600 ring-1 ring-inset ring-gray-200/80 shrink-0">
                          Navi Mumbai
                        </span>
                      </div>
                      <p className="text-[13px] sm:text-[13.5px] font-medium leading-relaxed text-gray-700">
                        507, V Times Square, Palm Beach Road, Sector-15, CBD
                        Belapur, Navi Mumbai, Maharashtra – 400614
                      </p>
                    </div>

                    {/* Branch Office (Delhi) */}
                    <div className="flex h-full flex-col rounded-xl border border-gray-100 bg-gray-50/60 p-3.5 sm:p-4 hover:border-red-100 transition-colors">
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                        <h3 className="flex items-center gap-1.5 whitespace-nowrap text-[10.5px] font-bold uppercase tracking-wider text-red-600">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          Branch Office
                        </h3>
                        <span className="whitespace-nowrap rounded-md bg-white px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-gray-600 ring-1 ring-inset ring-gray-200/80 shrink-0">
                          Delhi
                        </span>
                      </div>
                      <p className="text-[13px] sm:text-[13.5px] font-medium leading-relaxed text-gray-700">
                        Shop No-01, Ground Floor, Plot No-881, Khasra No-154,
                        Pooth Khurd, Bawana, Delhi – 110039
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 sm:mt-7 grid grid-cols-2 gap-2.5 sm:gap-3">
                  <a
                    href="https://wa.me/919167867476"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[42px] sm:h-[44px] items-center justify-center rounded-xl bg-[#25D366] px-4 sm:px-6 text-[13px] font-bold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-[#20bd5a]"
                  >
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+919167867476"
                    className="flex h-[42px] sm:h-[44px] items-center justify-center rounded-xl border border-gray-200 bg-white px-4 sm:px-6 text-[13px] font-bold text-gray-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-red-600 hover:text-red-600 hover:shadow-md"
                  >
                    Call Now
                  </a>
                </div>
              </div>

              <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-8 transition-shadow duration-300 hover:shadow-md">
                <h2 className="mb-4 sm:mb-6 flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900">
                  <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-gray-900" />
                  Business Hours
                </h2>
                <div className="flex flex-grow flex-col space-y-4 sm:space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-xl bg-gray-50/80 px-4 py-3 sm:px-5 sm:py-4 text-[13.5px] sm:text-[14px] ring-1 ring-inset ring-gray-100">
                      <span className="font-bold text-gray-900">
                        Monday – Saturday
                      </span>
                      <span className="font-semibold text-gray-700">
                        09:30 AM – 07:00 PM
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-red-50/80 px-4 py-3 sm:px-5 sm:py-4 text-[13.5px] sm:text-[14px] ring-1 ring-inset ring-red-100">
                      <span className="font-bold text-gray-900">Sunday</span>
                      <span className="font-bold text-red-600">Closed</span>
                    </div>
                  </div>

                  <div className="flex flex-col rounded-xl border border-gray-100 bg-gray-50/60 p-4 sm:p-5 hover:border-red-100 transition-colors">
                    <h3 className="mb-3 sm:mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-600">
                      <Wrench className="h-4 w-4" />
                      Our Services
                    </h3>
                    <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 text-[13px] sm:text-[13.5px] font-medium text-gray-700 lg:grid-cols-1 xl:grid-cols-2">
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Genuine Parts
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Aftermarket Parts
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Boom Lift Spares
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Scissor Lift Spares
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Telehandler Spares
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Spider Lift Spares
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Rental Support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Sales Support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> Technical Support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-red-600">✓</span> PAN India Delivery
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* === RIGHT COLUMN === */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:gap-8 h-full">
              {/* Compact Inquiry Form */}
              <InquiryForm />

              {/* Interactive Head Office & Branch Office Map */}
              <LocationMap />
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mx-auto mt-8 sm:mt-12 max-w-6xl flex flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-8 transition-shadow duration-300 hover:shadow-md">
            <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-gray-100">
              <details className="group py-3.5 sm:py-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900 text-[14px] sm:text-[15px]">
                  What types of machinery do you supply spare parts for?
                  <span className="transition duration-300 group-open:-rotate-180 text-red-600 shrink-0 ml-2">
                    <svg
                      fill="none"
                      height="20"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="20"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </span>
                </summary>
                <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14px] text-gray-600 leading-relaxed">
                  We specialize in supplying high-quality OEM and aftermarket
                  spare parts for Cranes, Aerial Work Platforms (AWPs),
                  including Boom Lifts, Scissor Lifts, Telehandlers, and Spider
                  Lifts across major brands like JLG, Genie, Skyjack, Sinoboom,
                  JCB, Liugong, Sany, XCMG &amp; Zoomlion.
                </p>
              </details>

              <details className="group py-3.5 sm:py-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900 text-[14px] sm:text-[15px]">
                  How can I ensure a spare part is exactly compatible with my
                  machine?
                  <span className="transition duration-300 group-open:-rotate-180 text-red-600 shrink-0 ml-2">
                    <svg
                      fill="none"
                      height="20"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="20"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </span>
                </summary>
                <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14px] text-gray-600 leading-relaxed">
                  To guarantee exact fitment, simply share your machine&apos;s
                  brand, model, year of manufacture, and the part number. Our
                  technical team cross-references these details in our database
                  to ensure 100% compatibility before giving you a quote.
                </p>
              </details>

              <details className="group py-3.5 sm:py-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900 text-[14px] sm:text-[15px]">
                  Do you provide genuine OEM parts or aftermarket alternatives?
                  <span className="transition duration-300 group-open:-rotate-180 text-red-600 shrink-0 ml-2">
                    <svg
                      fill="none"
                      height="20"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="20"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </span>
                </summary>
                <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14px] text-gray-600 leading-relaxed">
                  We offer both options based on your requirement. You can
                  choose genuine OEM parts for factory-spec reliability, or our
                  premium aftermarket parts that deliver excellent performance
                  and durability at a highly competitive price.
                </p>
              </details>

              <details className="group py-3.5 sm:py-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900 text-[14px] sm:text-[15px]">
                  What is your standard shipping process and delivery timeframe?
                  <span className="transition duration-300 group-open:-rotate-180 text-red-600 shrink-0 ml-2">
                    <svg
                      fill="none"
                      height="20"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="20"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </span>
                </summary>
                <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14px] text-gray-600 leading-relaxed">
                  We provide fast PAN India dispatch to minimize your machine
                  downtime. Most standard parts are shipped within 24 hours of
                  order confirmation via trusted logistics partners, ensuring
                  safe and timely delivery to your site.
                </p>
              </details>

              <details className="group py-3.5 sm:py-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-gray-900 text-[14px] sm:text-[15px]">
                  I have a faulty component but cannot find the part number. Can
                  you assist?
                  <span className="transition duration-300 group-open:-rotate-180 text-red-600 shrink-0 ml-2">
                    <svg
                      fill="none"
                      height="20"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="20"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      ></path>
                    </svg>
                  </span>
                </summary>
                <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14px] text-gray-600 leading-relaxed">
                  Absolutely! Our technical support team is here to help. Just
                  send us a clear photograph of the faulty component and your
                  machine&apos;s data plate on WhatsApp, and our experts will
                  quickly identify the correct part for you.
                </p>
              </details>
            </div>
          </div>

          {/* Premium Red Gradient CTA Banner */}
          <div className="mx-auto mt-8 sm:mt-12 flex max-w-6xl flex-col items-center justify-between gap-5 sm:gap-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-red-800 p-6 sm:p-8 shadow-[0_8px_30px_rgb(220,38,38,0.15)] lg:flex-row lg:px-12 lg:py-10 border border-red-500/20 transition-transform duration-500 hover:-translate-y-1">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
                Need a Quick Quotation?
              </h2>
              <p className="mt-2 text-[13.5px] sm:text-[15px] leading-relaxed text-red-100">
                Share your Part Number on WhatsApp and our team will help you
                identify the correct spare part and provide a quotation as
                quickly as possible.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-2.5 sm:gap-3 sm:w-auto sm:flex-row">
              <Link
                href="https://wa.me/919167867476"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[46px] sm:h-[48px] min-w-[200px] items-center justify-center rounded-xl bg-white px-6 text-[14px] font-bold text-red-700 shadow-md transition-all duration-200 hover:-translate-y-1 hover:bg-gray-50 hover:shadow-lg"
              >
                Get Quote on WhatsApp
              </Link>
              <a
                href="tel:+919167867476"
                className="flex h-[46px] sm:h-[48px] min-w-[160px] items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/70 px-6 text-[14px] font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:text-red-700"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}