import React from "react";
import { Bed, Bath, Square, Car, Calendar, MapPin, AlertCircle } from "lucide-react";
import type { Listing } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col">
      {/* Image placeholder */}
      <div className="relative h-48 bg-gradient-to-br from-[#E8F3EF] to-[#F3E9D8] flex items-center justify-center">
        <div className="text-center text-[#64748B]">
          <MapPin className="w-8 h-8 mx-auto mb-2 text-[#2F5D50] opacity-50" />
          <p className="text-xs">Baylee Estates</p>
        </div>
        {listing.isExample && (
          <div className="absolute top-3 left-3">
            <Badge variant="orange">Example listing</Badge>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant="navy">{listing.status}</Badge>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <div>
          <p className="font-bold text-[#102A43] text-lg leading-snug">{listing.priceLabel}</p>
          <p className="text-sm text-[#64748B] flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" /> {listing.address}
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-3 text-sm text-[#102A43]">
          {listing.beds && (
            <span className="flex items-center gap-1">
              <Bed className="w-4 h-4 text-[#2F5D50]" /> {listing.beds} bed
            </span>
          )}
          {listing.baths && (
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4 text-[#2F5D50]" /> {listing.baths} bath
            </span>
          )}
          {listing.sqft && (
            <span className="flex items-center gap-1">
              <Square className="w-4 h-4 text-[#2F5D50]" /> {listing.sqft.toLocaleString()} sq ft
            </span>
          )}
          {listing.garage && (
            <span className="flex items-center gap-1">
              <Car className="w-4 h-4 text-[#2F5D50]" /> {listing.garage}
            </span>
          )}
          {listing.yearBuilt && (
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-[#2F5D50]" /> Built {listing.yearBuilt}
            </span>
          )}
        </div>

        {listing.lotSize && (
          <p className="text-xs text-[#64748B]">Lot: {listing.lotSize}</p>
        )}

        <p className="text-sm text-[#64748B] leading-relaxed">{listing.description}</p>

        <div className="flex items-start gap-2 bg-[#F3E9D8] rounded-lg p-3 mt-auto">
          <AlertCircle className="w-4 h-4 text-[#7a5c30] mt-0.5 flex-shrink-0" />
          <p className="text-xs text-[#5c4020]">{listing.sourceNote}</p>
        </div>

        <Button variant="coral" href="/contact" fullWidth>
          Ask About This Home
        </Button>
      </div>
    </div>
  );
}
