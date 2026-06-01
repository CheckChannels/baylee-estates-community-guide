import React from "react";
import { FileText } from "lucide-react";

interface ResourceCardProps {
  title: string;
  description: string;
  href?: string;
}

export function ResourceCard({ title, description, href }: ResourceCardProps) {
  const content = (
    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start h-full">
      <div className="w-10 h-10 rounded-lg bg-[#E8F3EF] flex items-center justify-center flex-shrink-0">
        <FileText className="w-5 h-5 text-[#2F5D50]" />
      </div>
      <div>
        <h3 className="font-semibold text-[#102A43] mb-1 leading-snug">{title}</h3>
        <p className="text-sm text-[#64748B] leading-relaxed">{description}</p>
        {href && (
          <span className="text-sm text-[#2F5D50] font-medium mt-2 inline-block hover:underline">
            Read more →
          </span>
        )}
      </div>
    </div>
  );

  return content;
}
