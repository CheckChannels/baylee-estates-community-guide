import React from "react";
import { Building2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";

export function BuilderHistoryCard() {
  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-[#E8F3EF] flex items-center justify-center">
          <Building2 className="w-5 h-5 text-[#2F5D50]" />
        </div>
        <h3 className="text-xl font-bold text-[#102A43]">Built by Creekside Homes</h3>
      </div>
      <p className="text-[#64748B] text-sm leading-relaxed mb-4">
        Baylee Estates was built by Creekside Homes / Creekside Custom Homes, a South Carolina
        homebuilder active in the Horry County and Grand Strand area. The community was developed
        starting in the early 2020s and is described as completed in 2023.
      </p>
      <p className="text-[#64748B] text-sm leading-relaxed mb-5">
        United Homes Group announced in January 2024 that it acquired the homebuilding business
        and assets of Creekside Custom Homes. Baylee Estates is described as a completed
        community, so this builder information is provided as historical context for buyers
        researching the neighborhood.
      </p>
      <DisclaimerBox
        text="Builder information is provided for historical context. Baylee Estates is described as a completed community, so current opportunities are generally resale homes. Verify all builder warranty, HOA, and property details independently."
      />
    </Card>
  );
}
