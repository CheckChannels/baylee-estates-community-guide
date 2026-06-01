import React from "react";
import { GraduationCap, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";

const schools = [
  { level: "Elementary", name: "Aynor Elementary School" },
  { level: "Middle", name: "Aynor Middle School" },
  { level: "High", name: "Aynor High School" },
];

export function SchoolInfoCard() {
  return (
    <Card className="bg-[#E8F3EF] border-[#b2d8c8]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-[#2F5D50] flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-lg font-bold text-[#102A43]">
          Schools Referenced in Recent Listing Data
        </h3>
      </div>
      <div className="space-y-3 mb-4">
        {schools.map((s) => (
          <div key={s.level} className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#2F5D50] bg-white rounded-full px-2 py-0.5 border border-[#b2d8c8] w-20 text-center">
              {s.level}
            </span>
            <span className="text-sm font-medium text-[#102A43]">{s.name}</span>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-2 bg-white rounded-lg p-3 border border-[#b2d8c8]">
        <AlertCircle className="w-4 h-4 text-[#7a5c30] mt-0.5 flex-shrink-0" />
        <p className="text-xs text-[#5c4020]">
          School assignments can change. Verify directly with Horry County Schools or the
          appropriate district before making a purchase decision.
        </p>
      </div>
    </Card>
  );
}
