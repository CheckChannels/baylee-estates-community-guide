import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { BuilderHistoryCard } from "@/components/community/BuilderHistoryCard";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { CTASection } from "@/components/ui/CTASection";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Baylee Estates Builder History | Creekside Homes",
  description:
    "Learn about Baylee Estates builder history, Creekside Homes, and the completed community context for current resale buyers.",
};

const resaleTips = [
  {
    title: "Resale availability changes",
    body: "In a completed community, home availability depends entirely on individual sellers deciding to list. Inventory can be limited and timing varies.",
  },
  {
    title: "Condition and upgrades vary by home",
    body: "Each resale home reflects the choices and maintenance of its original owner. Have a professional inspect the property and review any upgrade documentation.",
  },
  {
    title: "HOA details should be verified",
    body: "Dues, restrictions, management, and included services should be confirmed with the HOA, seller, listing agent, or closing attorney — not assumed from community-level data.",
  },
  {
    title: "Builder warranties may vary",
    body: "Structural and other warranties from Creekside Homes may vary in age, remaining coverage, and transferability. Review any available warranty documentation carefully.",
  },
  {
    title: "Always inspect and verify",
    body: "Commission a professional home inspection and verify all property details independently before closing.",
  },
];

export default function BuilderPage() {
  return (
    <div>
      <Hero
        title="Baylee Estates Builder History"
        subtitle="Baylee Estates was built by Creekside Homes / Creekside Custom Homes. The community is described as completed, so this information is provided for historical context."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">

        <BuilderHistoryCard />

        {/* Completed community context */}
        <section>
          <SectionHeader
            title="What 'Completed Community' Means for Buyers"
            subtitle="Baylee Estates is described as a completed community — meaning construction is no longer underway. Here's what that typically means for resale buyers."
          />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {resaleTips.map((tip) => (
              <div key={tip.title} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm flex gap-4">
                <CheckCircle className="w-5 h-5 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[#102A43] mb-1">{tip.title}</p>
                  <p className="text-sm text-[#64748B] leading-relaxed">{tip.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* United Homes Group context */}
        <section className="bg-[#F3E9D8] rounded-2xl p-6 border border-[#e0d0b0]">
          <h2 className="text-xl font-bold text-[#102A43] mb-3">United Homes Group Acquisition</h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            United Homes Group announced in January 2024 that it acquired the homebuilding business
            and assets of Creekside Custom Homes. Baylee Estates is described as a completed
            community, so this acquisition is relevant as historical context for buyers who want to
            understand the builder background — not as an indication of active new construction.
          </p>
          <p className="text-sm text-[#64748B] leading-relaxed mt-3">
            If you have questions about builder warranties, existing homebuilder relationships, or
            the current status of the community, we recommend contacting the site owner or a local
            real estate professional.
          </p>
        </section>

        <DisclaimerBox text="Builder information is provided for historical context only. Baylee Estates is described as a completed community. Verify all property details, warranties, HOA information, and availability independently before making a purchase decision." />

        <CTASection
          title="Ask About Baylee Estates Resales"
          description="Contact us for current resale availability, pricing, and neighborhood details."
          primaryLabel="Request Current Listings"
          primaryHref="/homes-for-sale"
          secondaryLabel="Ask a Question"
          secondaryHref="/contact"
          variant="green"
        />
      </div>
    </div>
  );
}
