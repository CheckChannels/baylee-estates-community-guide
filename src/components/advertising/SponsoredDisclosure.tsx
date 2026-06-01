import React from "react";

interface SponsoredDisclosureProps {
  text?: string;
  className?: string;
}

export function SponsoredDisclosure({
  text = "Sponsored",
  className = "",
}: SponsoredDisclosureProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-[#F3E9D8] text-[#7a5c30] border border-[#e0d0b0] ${className}`}
    >
      {text}
    </span>
  );
}
