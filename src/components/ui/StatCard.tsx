import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  icon?: LucideIcon;
  className?: string;
}

export function StatCard({ label, value, icon: Icon, className = "" }: StatCardProps) {
  return (
    <div
      className={`bg-white rounded-xl border border-[#E2E8F0] p-5 flex flex-col gap-2 shadow-sm ${className}`}
    >
      {Icon && (
        <div className="w-9 h-9 rounded-lg bg-[#E8F3EF] flex items-center justify-center mb-1">
          <Icon className="w-5 h-5 text-[#2F5D50]" />
        </div>
      )}
      <p className="text-2xl font-bold text-[#102A43] leading-tight">{value}</p>
      <p className="text-sm text-[#64748B]">{label}</p>
    </div>
  );
}
