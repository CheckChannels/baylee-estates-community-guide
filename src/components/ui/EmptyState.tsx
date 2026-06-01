import React from "react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, ctaLabel, ctaHref, icon }: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-6">
      {icon && <div className="flex justify-center mb-4">{icon}</div>}
      <h3 className="text-xl font-bold text-[#102A43] mb-2">{title}</h3>
      {description && <p className="text-[#64748B] mb-6 max-w-md mx-auto">{description}</p>}
      {ctaLabel && ctaHref && (
        <Button variant="coral" href={ctaHref}>
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}
