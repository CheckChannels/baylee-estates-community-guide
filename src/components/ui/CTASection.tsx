import React from "react";
import { Button } from "./Button";

interface CTASectionProps {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref?: string;
  primaryOnClick?: () => void;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "green" | "navy" | "sand";
  className?: string;
}

const variants = {
  green: "bg-[#2F5D50] text-white",
  navy: "bg-[#102A43] text-white",
  sand: "bg-[#F3E9D8] text-[#102A43]",
};

export function CTASection({
  title,
  description,
  primaryLabel,
  primaryHref,
  primaryOnClick,
  secondaryLabel,
  secondaryHref,
  variant = "green",
  className = "",
}: CTASectionProps) {
  return (
    <section className={`rounded-2xl px-8 py-12 text-center ${variants[variant]} ${className}`}>
      <h2 className="text-2xl md:text-3xl font-bold mb-3">{title}</h2>
      {description && (
        <p className={`text-base md:text-lg mb-8 max-w-2xl mx-auto ${variant === "sand" ? "text-[#64748B]" : "opacity-90"}`}>
          {description}
        </p>
      )}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          variant={variant === "sand" ? "primary" : "coral"}
          size="lg"
          href={primaryHref}
          onClick={primaryOnClick}
        >
          {primaryLabel}
        </Button>
        {secondaryLabel && secondaryHref && (
          <Button
            variant="outline"
            size="lg"
            href={secondaryHref}
            className={variant !== "sand" ? "border-white text-white hover:bg-white/10" : ""}
          >
            {secondaryLabel}
          </Button>
        )}
      </div>
    </section>
  );
}
