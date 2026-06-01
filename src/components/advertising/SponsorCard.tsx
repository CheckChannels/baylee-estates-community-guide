import React from "react";
import Link from "next/link";
import { SponsoredDisclosure } from "./SponsoredDisclosure";
import type { Advertiser } from "@/types";

interface SponsorCardProps {
  advertiser: Advertiser;
}

export function SponsorCard({ advertiser }: SponsorCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#64748B] font-medium">{advertiser.category}</span>
        <SponsoredDisclosure />
      </div>
      <p className="font-bold text-[#102A43]">{advertiser.businessName}</p>
      <p className="text-sm text-[#64748B] leading-relaxed">{advertiser.description}</p>
      {advertiser.phone && (
        <a href={`tel:${advertiser.phone}`} className="text-sm text-[#2F5D50] font-semibold hover:underline">
          {advertiser.phone}
        </a>
      )}
      {advertiser.website && (
        <Link href={advertiser.website} className="text-sm text-[#2F5D50] hover:underline" target="_blank" rel="noopener noreferrer">
          Visit website →
        </Link>
      )}
    </div>
  );
}
