import React from "react";
import { Shield, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function HOAInfoCard() {
  return (
    <Card className="bg-[#F3E9D8] border-[#e0d0b0]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-[#102A43] flex items-center justify-center">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-lg font-bold text-[#102A43]">HOA Information</h3>
      </div>
      <p className="text-sm text-[#64748B] mb-4 leading-relaxed">
        Some recent listing data has referenced an HOA fee around{" "}
        <strong className="text-[#102A43]">$25/month</strong>. This figure is derived from
        example listing references and should not be taken as a current, confirmed, or
        guaranteed amount.
      </p>
      <div className="flex items-start gap-2 bg-white rounded-lg p-3 border border-[#e0d0b0]">
        <AlertCircle className="w-4 h-4 text-[#7a5c30] mt-0.5 flex-shrink-0" />
        <p className="text-xs text-[#5c4020]">
          HOA dues, restrictions, management details, and included services should be verified
          directly with the HOA, seller, listing agent, closing attorney, or appropriate source.
        </p>
      </div>
    </Card>
  );
}
