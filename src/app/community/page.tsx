import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { FAQAccordion } from "@/components/community/FAQAccordion";
import { SchoolInfoCard } from "@/components/community/SchoolInfoCard";
import { HOAInfoCard } from "@/components/community/HOAInfoCard";
import { NewsletterCTA } from "@/components/marketing/NewsletterCTA";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { CheckCircle } from "lucide-react";
import { communityProfile, faqItems } from "@/data/communityData";

export const metadata: Metadata = {
  title: "Baylee Estates Community Information | Aynor / Galivants Ferry Area",
  description:
    "Learn about Baylee Estates, a completed single-family home community on Baylee Circle near Aynor and Galivants Ferry, SC.",
};

const quickFacts = [
  { label: "Community Type", value: "Single-family homes" },
  { label: "Homesites", value: "61" },
  { label: "Layout", value: "Single loop — Baylee Circle" },
  { label: "Completed", value: "2023" },
  { label: "Builder", value: "Creekside Homes" },
  { label: "Home Sizes", value: "~1,300–2,300+ sq ft" },
  { label: "Location", value: "Near Aynor and Galivants Ferry" },
  { label: "Road Access", value: "Floyd Page Rd / Hwy 501 / Hwy 22" },
];

export default function CommunityPage() {
  return (
    <div>
      <Hero
        title="Baylee Estates Community Information"
        subtitle="A completed single-family home community on Baylee Circle near Aynor and Galivants Ferry in Horry County, South Carolina."
        primaryLabel="Request Homes for Sale"
        primaryHref="/homes-for-sale"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* Overview */}
        <section>
          <SectionHeader title="Community Overview" />
          <div className="mt-6 prose prose-slate max-w-none text-[#64748B] leading-relaxed space-y-4">
            <p>
              Baylee Estates is a completed single-family home community located on Baylee Circle in
              Galivants Ferry, South Carolina — near the town of Aynor in Horry County. The
              community sits directly off Floyd Page Road and is contained within a single loop,
              giving it a quiet, close-knit neighborhood character.
            </p>
            <p>
              Built by Creekside Homes / Creekside Custom Homes starting in the early 2020s, the
              community includes 61 single-family homesites and is described as completed in 2023.
              Because new construction is no longer underway, current opportunities are generally
              resale homes — availability and pricing vary by listing.
            </p>
            <p>
              The Galivants Ferry mailing address and proximity to Highway 501 and Highway 22 make
              Baylee Estates appealing for buyers seeking a rural setting with convenient access to
              Aynor, Conway, and the broader Myrtle Beach and Grand Strand area.
            </p>
          </div>
        </section>

        {/* Quick Facts */}
        <section>
          <SectionHeader title="Quick Facts" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {quickFacts.map((f) => (
              <div key={f.label} className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm">
                <p className="text-xs text-[#64748B] mb-1">{f.label}</p>
                <p className="text-sm font-semibold text-[#102A43]">{f.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <NewsletterCTA
          title="Follow Baylee Estates Community Updates"
          description="Get occasional updates about resale activity, neighborhood information, HOA notes, schools, and nearby community news."
        />

        {/* Home Styles */}
        <section>
          <SectionHeader
            title="Home Styles & Common Features"
            subtitle="Based on recent resale listing references — features vary by property."
          />
          <div className="mt-6 bg-white rounded-xl border border-[#E2E8F0] p-6">
            <p className="text-sm text-[#64748B] mb-5 italic">
              Recent resale listings have shown features such as the following. These are examples
              only — always verify features, conditions, and upgrades with the listing agent or
              inspection.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Single-level layouts",
                "3–4 bedrooms",
                "2 bathrooms",
                "2-car garages",
                "Patios or porches",
                "Vinyl siding",
                "Slab foundations",
                "Open kitchen/living areas",
                "Underground utilities (per listing data)",
                "Public water and sewer (per listing data)",
                "Electricity and cable availability",
              ].map((f) => (
                <div key={f} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-[#64748B]">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOA + Schools */}
        <section>
          <SectionHeader title="HOA & School Information" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <HOAInfoCard />
            <SchoolInfoCard />
          </div>
        </section>

        {/* Utilities */}
        <section>
          <SectionHeader title="Utilities & Infrastructure" />
          <div className="mt-4 bg-white rounded-xl border border-[#E2E8F0] p-6">
            <p className="text-sm text-[#64748B] leading-relaxed">
              {communityProfile.utilitiesNotes}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <FAQAccordion items={faqItems} />

        {/* Disclaimer */}
        <DisclaimerBox text={communityProfile.disclaimer} />
      </div>
    </div>
  );
}
