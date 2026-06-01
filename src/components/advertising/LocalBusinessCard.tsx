import React from "react";
import Link from "next/link";
import { SponsoredDisclosure } from "./SponsoredDisclosure";
import type { Advertiser } from "@/types";

interface LocalBusinessCardProps {
  advertiser: Advertiser;
}

export function LocalBusinessCard({ advertiser }: LocalBusinessCardProps) {
  if (advertiser.status === "placeholder") {
    return (
      <div className="bg-white rounded-xl border-2 border-dashed border-[#E2E8F0] p-5 flex flex-col gap-2 items-center text-center">
        <span className="text-xs text-[#64748B] font-medium uppercase tracking-wide">{advertiser.category}</span>
        <p className="text-sm font-semibold text-[#102A43]">{advertiser.businessName}</p>
        <p className="text-xs text-[#64748B]">{advertiser.description}</p>
        <Link href="/advertise" className="text-xs text-[#2F5D50] font-semibold hover:underline mt-1">
          Claim this spot →
        </Link>
        <SponsoredDisclosure />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#64748B] font-medium">{advertiser.category}</span>
        <SponsoredDisclosure />
      </div>
      <p className="font-bold text-[#102A43]">{advertiser.businessName}</p>
      <p className="text-sm text-[#64748B]">{advertiser.description}</p>
    </div>
  );
}
