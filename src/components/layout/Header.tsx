"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link
            href="/"
            className="flex flex-col leading-tight"
            aria-label="Baylee Estates Community Guide — Home"
          >
            <span className="font-bold text-[#102A43] text-base sm:text-lg">
              Baylee Estates
            </span>
            <span className="text-xs text-[#64748B] hidden sm:block">
              Community Guide
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-[#102A43] rounded-lg hover:bg-[#E8F3EF] hover:text-[#2F5D50] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-1.5 text-sm font-medium text-[#2F5D50] hover:underline"
            >
              <Phone className="w-4 h-4" />
              {siteConfig.phone}
            </a>
            <Button variant="coral" size="sm" href="/homes-for-sale">
              {siteConfig.primaryCTA}
            </Button>
          </div>

          {/* Mobile actions */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={siteConfig.phoneHref}
              aria-label={`Call ${siteConfig.phone}`}
              className="p-2 text-[#2F5D50]"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-[#102A43] rounded-lg hover:bg-[#E8F3EF] focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pb-4 pt-2">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-3 text-base font-medium text-[#102A43] rounded-lg hover:bg-[#E8F3EF] hover:text-[#2F5D50] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#E2E8F0] mt-2">
              <Button variant="coral" href="/homes-for-sale" fullWidth onClick={() => setMobileOpen(false)}>
                {siteConfig.primaryCTA}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
