import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "green" | "navy" | "sand" | "coral" | "gray" | "orange";
  className?: string;
}

const variants = {
  green: "bg-[#E8F3EF] text-[#2F5D50]",
  navy: "bg-[#102A43] text-white",
  sand: "bg-[#F3E9D8] text-[#7a5c30]",
  coral: "bg-[#fde8e0] text-[#D66A4A]",
  gray: "bg-gray-100 text-[#64748B]",
  orange: "bg-orange-100 text-orange-700",
};

export function Badge({ children, variant = "green", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
