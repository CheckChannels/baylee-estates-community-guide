import React from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface NewsletterCTAProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  variant?: "green" | "sand";
}

export function NewsletterCTA({
  title = "Get Baylee Estates Updates",
  description = "Sign up for resale availability, neighborhood updates, local market notes, and nearby new community alerts.",
  ctaLabel = "Sign Up for Updates",
  variant = "green",
}: NewsletterCTAProps) {
  const bg = variant === "sand" ? "bg-[#F3E9D8]" : "bg-[#E8F3EF]";
  const border = variant === "sand" ? "border-[#e0d0b0]" : "border-[#b2d8c8]";

  return (
    <div className={`rounded-2xl border ${bg} ${border} p-8 flex flex-col md:flex-row items-center gap-6`}>
      <div className="w-12 h-12 rounded-full bg-[#2F5D50] flex items-center justify-center flex-shrink-0">
        <Bell className="w-6 h-6 text-white" />
      </div>
      <div className="flex-1 text-center md:text-left">
        <h3 className="text-xl font-bold text-[#102A43] mb-2">{title}</h3>
        <p className="text-sm text-[#64748B]">{description}</p>
      </div>
      <Button variant="coral" size="md" href="/newsletter" className="whitespace-nowrap flex-shrink-0">
        {ctaLabel}
      </Button>
    </div>
  );
}
