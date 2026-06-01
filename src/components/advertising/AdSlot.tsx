import React from "react";
import Link from "next/link";
import { Megaphone } from "lucide-react";
import { SponsoredDisclosure } from "./SponsoredDisclosure";
import type { Advertiser } from "@/types";
import { sampleAdvertisers } from "@/data/advertisingData";

interface AdSlotProps {
  placementId: string;
  title?: string;
  size?: "sm" | "md" | "lg";
  fallbackText?: string;
  showAdvertiseCTA?: boolean;
  className?: string;
}

export function AdSlot({
  placementId,
  title,
  size = "md",
  fallbackText = "Sponsored placement available",
  showAdvertiseCTA = true,
  className = "",
}: AdSlotProps) {
  const advertiser: Advertiser | undefined = sampleAdvertisers.find(
    (a) => a.placement === placementId && a.status === "active"
  );

  if (advertiser) {
    return (
      <div className={`rounded-xl border border-[#E2E8F0] bg-white p-5 ${className}`}>
        <div className="flex items-center justify-between mb-3">
          {title && <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wide">{title}</p>}
          <SponsoredDisclosure />
        </div>
        <p className="font-semibold text-[#102A43]">{advertiser.businessName}</p>
        <p className="text-sm text-[#64748B] mt-1">{advertiser.description}</p>
        {advertiser.phone && (
          <a href={`tel:${advertiser.phone}`} className="text-sm text-[#2F5D50] font-medium mt-2 inline-block hover:underline">
            {advertiser.phone}
          </a>
        )}
      </div>
    );
  }

  // Placeholder
  return (
    <div
      className={`rounded-xl border-2 border-dashed border-[#E2E8F0] bg-[#FAF7F1] flex flex-col items-center justify-center text-center gap-3 ${
        size === "sm" ? "p-4" : size === "lg" ? "p-10" : "p-6"
      } ${className}`}
    >
      <div className="w-10 h-10 rounded-full bg-[#E8F3EF] flex items-center justify-center">
        <Megaphone className="w-5 h-5 text-[#2F5D50]" />
      </div>
      <div>
        <p className="text-sm font-semibold text-[#64748B]">{fallbackText}</p>
        {showAdvertiseCTA && (
          <Link
            href="/advertise"
            className="text-xs text-[#2F5D50] font-medium hover:underline mt-1 inline-block"
          >
            Advertise here →
          </Link>
        )}
      </div>
      <SponsoredDisclosure text="Advertisement" />
    </div>
  );
}
