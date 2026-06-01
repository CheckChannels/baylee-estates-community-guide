import React from "react";
import Link from "next/link";
import { Phone, Mail, Home } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { CompactFooterSignup } from "@/components/forms/CompactFooterSignup";

export function Footer() {
  const quickLinks = [
    { label: "Homes for Sale", href: "/homes-for-sale" },
    { label: "Community", href: "/community" },
    { label: "Builder", href: "/builder" },
    { label: "Location", href: "/location" },
    { label: "Resources", href: "/resources" },
  ];

  const moreLinks = [
    { label: "Updates / Newsletter", href: "/newsletter" },
    { label: "Advertise", href: "/advertise" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
  ];

  return (
    <footer className="bg-[#102A43] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <Home className="w-5 h-5 text-[#4db893]" />
              <span className="font-bold text-lg">Baylee Estates</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {siteConfig.tagline}
            </p>
            <p className="text-xs text-slate-400">
              Presented by {siteConfig.brokerageName}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-slate-400">
              Community
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-slate-400">
              More
            </h3>
            <ul className="space-y-2">
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-4 text-slate-400">
              Contact
            </h3>
            <div className="space-y-3 mb-6">
              <p className="text-sm font-semibold text-white">{siteConfig.brokerageName}</p>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                {siteConfig.email}
              </a>
            </div>

            <h3 className="font-semibold text-sm uppercase tracking-wide mb-3 text-slate-400">
              Get Updates
            </h3>
            <CompactFooterSignup />
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 space-y-4">
          {/* Advertising CTA */}
          <div className="bg-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-300">
              Local business? Advertise to Baylee Estates homeowners and buyers.
            </p>
            <Link
              href="/advertise"
              className="text-sm font-semibold text-[#4db893] hover:underline whitespace-nowrap"
            >
              Learn about advertising →
            </Link>
          </div>

          {/* EHO + Disclaimer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-500">
            <div>
              <p className="mb-1 font-medium text-slate-400">Equal Housing Opportunity</p>
              <p>
                This website is presented in compliance with the Fair Housing Act.
                We are committed to equal housing opportunity.
              </p>
            </div>
            <div className="space-y-1">
              <p>
                Not an official HOA website unless otherwise stated. Property information,
                pricing, availability, HOA details, school assignments, square footage,
                lot sizes, utilities, community features, and advertising placements should
                be independently verified.
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-600 border-t border-slate-700 pt-4 flex flex-col sm:flex-row justify-between gap-2">
            <p>© {new Date().getFullYear()} Baylee Estates Community Guide. All rights reserved.</p>
            <p>Last updated: {siteConfig.lastUpdated}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
