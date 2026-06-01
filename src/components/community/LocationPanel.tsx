import React from "react";
import { MapPin, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";

const distances = [
  { label: "Downtown Aynor", value: "~5 min", icon: <Clock className="w-4 h-4" /> },
  { label: "Highway 22", value: "< 10 min", icon: <Navigation className="w-4 h-4" /> },
  { label: "Conway", value: "~20 min", icon: <Clock className="w-4 h-4" /> },
  { label: "Myrtle Beach", value: "~40 min", icon: <Clock className="w-4 h-4" /> },
  { label: "I-95", value: "~30 min", icon: <Navigation className="w-4 h-4" /> },
  { label: "Grand Strand Beaches", value: "~45 min", icon: <Clock className="w-4 h-4" /> },
];

export function LocationPanel() {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      {/* Map placeholder */}
      <div className="h-56 bg-gradient-to-br from-[#E8F3EF] to-[#F3E9D8] relative flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-10 h-10 text-[#D66A4A] mx-auto mb-2" />
          <p className="text-[#102A43] font-semibold text-sm">Baylee Circle</p>
          <p className="text-[#64748B] text-xs">Galivants Ferry, SC 29544</p>
          <p className="text-xs text-[#64748B] mt-1 italic">Map location is approximate</p>
        </div>
        <div className="absolute bottom-3 right-3">
          <Button
            variant="primary"
            size="sm"
            href="https://www.google.com/maps/search/Baylee+Circle+Galivants+Ferry+SC+29544"
          >
            Open in Google Maps
          </Button>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-bold text-[#102A43] mb-4">Approximate Travel Times</h3>
        <div className="grid grid-cols-2 gap-3">
          {distances.map((d) => (
            <div key={d.label} className="flex items-center gap-2">
              <span className="text-[#2F5D50]">{d.icon}</span>
              <div>
                <p className="text-xs text-[#64748B]">{d.label}</p>
                <p className="text-sm font-semibold text-[#102A43]">{d.value}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#64748B] mt-4 italic">
          Drive times are approximate and vary by route, traffic, and conditions.
        </p>
      </div>
    </div>
  );
}
