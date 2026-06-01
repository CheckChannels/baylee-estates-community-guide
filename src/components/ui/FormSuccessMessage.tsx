import React from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "./Button";

interface FormSuccessMessageProps {
  message: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function FormSuccessMessage({
  message,
  secondaryLabel,
  secondaryHref,
}: FormSuccessMessageProps) {
  return (
    <div className="bg-[#E8F3EF] border border-[#b2d8c8] rounded-xl p-6 flex flex-col items-center text-center gap-4">
      <CheckCircle className="w-10 h-10 text-[#2F5D50]" />
      <p className="text-[#102A43] font-medium text-base">{message}</p>
      {secondaryLabel && secondaryHref && (
        <Button variant="outline" href={secondaryHref} size="sm">
          {secondaryLabel}
        </Button>
      )}
    </div>
  );
}
