import React from "react";
import { Home, MapPin, Calendar, Users, Ruler, Building } from "lucide-react";

interface QuickFact {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const facts: QuickFact[] = [
  { icon: <Building className="w-5 h-5" />, label: "Community Type", value: "Single-family homes" },
  { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Baylee Circle, Galivants Ferry, SC" },
  { icon: <Home className="w-5 h-5" />, label: "Homesites", value: "61" },
  { icon: <Calendar className="w-5 h-5" />, label: "Completed", value: "2023" },
  { icon: <Users className="w-5 h-5" />, label: "Builder", value: "Creekside Homes" },
  { icon: <Ruler className="w-5 h-5" />, label: "Home Sizes", value: "~1,300–2,300+ sq ft" },
  { icon: <MapPin className="w-5 h-5" />, label: "Nearby", value: "Aynor, Conway, Myrtle Beach" },
  { icon: <Building className="w-5 h-5" />, label: "Road Access", value: "Floyd Page Rd / Hwy 501 / Hwy 22" },
];

export function QuickFactsGrid() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#2F5D50] mb-6">
          Community at a Glance
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="bg-[#FAF7F1] rounded-xl p-5 border border-[#E2E8F0]"
            >
              <div className="w-9 h-9 rounded-lg bg-[#E8F3EF] flex items-center justify-center mb-3 text-[#2F5D50]">
                {fact.icon}
              </div>
              <p className="text-xs text-[#64748B] mb-1">{fact.label}</p>
              <p className="text-sm font-semibold text-[#102A43] leading-snug">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
