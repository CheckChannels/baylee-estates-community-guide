import React from "react";
import { AlertCircle } from "lucide-react";

interface DisclaimerBoxProps {
  text: string;
  className?: string;
}

export function DisclaimerBox({ text, className = "" }: DisclaimerBoxProps) {
  return (
    <div
      className={`bg-[#F3E9D8] border border-[#e0d0b0] rounded-xl p-4 flex gap-3 items-start ${className}`}
    >
      <AlertCircle className="w-5 h-5 text-[#7a5c30] mt-0.5 flex-shrink-0" />
      <p className="text-sm text-[#5c4020] leading-relaxed">{text}</p>
    </div>
  );
}
