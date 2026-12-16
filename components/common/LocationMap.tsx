"use client";

import { useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";

const LOCATIONS = {
  mumbai: {
    label: "Navi Mumbai (HQ)",
    title: "Infinity Equipments And Spares - Navi Mumbai Head Office",
    shortAddress:
      "507, V Times Square, Sector-15, CBD Belapur, Navi Mumbai - 400614",
    embedUrl:
      "https://maps.google.com/maps?q=Infinity+Equipments+And+Spares,+507,+V+Times+Square,+Palm+Beach+Rd,+Sector+15,+CBD+Belapur,+Navi+Mumbai,+Maharashtra+400614&ll=19.0119662,73.035399&hl=en&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/place/507,+Infinity+Equipments+And+Spares,+V+Times+Square,+Palm+Beach+Rd,+Sector+15,+CBD+Belapur,+Navi+Mumbai,+Maharashtra+400614/@19.0119662,73.035399,16z/data=!4m6!3m5!1s0x3be7c3a6491ed7f7:0xe62614838b8e2514!8m2!3d19.0119662!4d73.035399!16s%2Fg%2F11y69bd_g4",
  },
  delhi: {
    label: "Delhi (Branch)",
    title: "Infinity Equipments And Spares - Delhi Branch Office",
    shortAddress:
      "Shop No-01, Plot No-881, Pooth Khurd, Bawana, Delhi - 110039",
    embedUrl:
      "https://maps.google.com/maps?q=28.765139,77.047977&hl=en&z=16&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=28.765139,77.047977",
  },
} as const;

export default function LocationMap() {
  const [activeOffice, setActiveOffice] = useState<"mumbai" | "delhi">("mumbai");
  const current = LOCATIONS[activeOffice];

  return (
    <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-3 shadow-sm overflow-hidden flex-grow min-h-[360px] transition-shadow duration-300 hover:shadow-md">
      {/* Office Switcher Tabs */}
      <div className="mb-3 flex items-center gap-2 rounded-xl bg-gray-100/80 p-1">
        <button
          type="button"
          onClick={() => setActiveOffice("mumbai")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-bold transition-all duration-200 cursor-pointer ${
            activeOffice === "mumbai"
              ? "bg-red-600 text-white shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>{LOCATIONS.mumbai.label}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveOffice("delhi")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-bold transition-all duration-200 cursor-pointer ${
            activeOffice === "delhi"
              ? "bg-red-600 text-white shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>{LOCATIONS.delhi.label}</span>
        </button>
      </div>

      {/* Google Map Iframe */}
      <div className="relative w-full flex-grow min-h-[250px] overflow-hidden rounded-xl bg-gray-50">
        <iframe
          key={activeOffice}
          title={current.title}
          src={current.embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          className="absolute inset-0 h-full w-full"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Bottom Address Bar & Directions Link */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pt-1 text-[12px]">
        <p className="font-medium text-gray-600 truncate max-w-[70%]">
          {current.shortAddress}
        </p>
        <a
          href={current.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-red-600 hover:text-red-700 transition-colors shrink-0"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}