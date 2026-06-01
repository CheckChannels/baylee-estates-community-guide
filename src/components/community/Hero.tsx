import React from "react";
import { Button } from "@/components/ui/Button";

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  trustNote?: string;
  quickFacts?: { label: string; value: string }[];
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  trustNote,
  quickFacts,
}: HeroProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#102A43] via-[#1a3a55] to-[#2F5D50] text-white overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-widest text-[#4db893] mb-4">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5">{title}</h1>
          <p className="text-base md:text-xl text-slate-300 leading-relaxed mb-8 max-w-2xl">
            {subtitle}
          </p>

          {(primaryLabel || secondaryLabel) && (
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {primaryLabel && primaryHref && (
                <Button variant="coral" size="lg" href={primaryHref}>
                  {primaryLabel}
                </Button>
              )}
              {secondaryLabel && secondaryHref && (
                <Button
                  variant="outline"
                  size="lg"
                  href={secondaryHref}
                  className="border-white text-white hover:bg-white/10"
                >
                  {secondaryLabel}
                </Button>
              )}
            </div>
          )}

          {trustNote && (
            <p className="text-xs text-slate-400">{trustNote}</p>
          )}
        </div>

        {quickFacts && quickFacts.length > 0 && (
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20"
              >
                <p className="text-lg font-bold">{fact.value}</p>
                <p className="text-xs text-slate-300">{fact.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
