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
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white font-sans">
        
        <EnquiryProvider>

          <ScrollToTop />

          <Navbar />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

          <FloatingWhatsApp />

          <EnquiryDrawer />

        </EnquiryProvider>

        <Analytics />

      </body>
    </html>
  );
}
