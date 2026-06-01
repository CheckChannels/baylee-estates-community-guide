import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { ResourceCard } from "@/components/community/ResourceCard";
import { NewsletterCTA } from "@/components/marketing/NewsletterCTA";
import { AdSlot } from "@/components/advertising/AdSlot";
import { SectionHeader } from "@/components/layout/SectionHeader";

export const metadata: Metadata = {
  title: "Baylee Estates Resources | Buyer, Seller & Homeowner Guides",
  description:
    "Helpful Baylee Estates resources for buyers, sellers, homeowners, school verification, HOA questions, and local services.",
};

const buyerResources = [
  {
    title: "Buying a Resale Home in a Completed Newer Community",
    description: "What to expect when purchasing in a completed neighborhood — from inspections and warranty considerations to HOA verification and resale pricing context.",
  },
  {
    title: "Questions to Ask About HOA Fees and Restrictions",
    description: "A checklist of questions to ask before closing on a home with an HOA — covering dues, restrictions, reserves, management, and enforcement.",
  },
  {
    title: "What to Verify Before Buying in Baylee Estates",
    description: "A practical checklist covering property condition, HOA details, school assignments, utilities, and community-specific items relevant to Baylee Estates buyers.",
  },
  {
    title: "How to Sign Up for Baylee Estates Updates",
    description: "Learn how to receive resale alerts, market updates, and community news for Baylee Estates and nearby communities.",
  },
];

const sellerResources = [
  {
    title: "How to Prepare Your Baylee Estates Home for Sale",
    description: "Practical steps for getting your Baylee Estates home ready — from curb appeal and repairs to pricing strategy and listing preparation.",
  },
  {
    title: "Understanding the Baylee Estates Resale Market",
    description: "Overview of what drives pricing and demand in a completed single-family community — and how to position your home competitively.",
  },
];

const communityResources = [
  {
    title: "Creekside Homes and Builder History",
    description: "Background on Creekside Homes / Creekside Custom Homes, the builder of Baylee Estates, and the United Homes Group acquisition announced in January 2024.",
  },
  {
    title: "Moving to the Aynor / Galivants Ferry Area",
    description: "Resources for people relocating to the Aynor and Galivants Ferry area — covering utilities, local services, schools, and regional orientation.",
  },
  {
    title: "Local Utility and Service Checklist",
    description: "A checklist for setting up utilities and local services when moving into a Baylee Estates home — including water, sewer, electricity, and cable.",
  },
  {
    title: "School Assignment Verification Checklist",
    description: "Steps to verify school assignments for Baylee Estates homes with Horry County Schools — including how to contact the district and what to ask.",
  },
];

const businessResources = [
  {
    title: "Advertising Opportunities for Local Businesses",
    description: "How local businesses can reach Baylee Estates homeowners and buyers through sponsored placements, directory listings, newsletter sponsorships, and category sponsorships.",
  },
];

export default function ResourcesPage() {
  return (
    <div>
      <Hero
        title="Baylee Estates Resources"
        subtitle="Helpful guides for buyers, sellers, homeowners, and local businesses connected to Baylee Estates and the Aynor / Galivants Ferry area."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* Buyer Resources */}
        <section>
          <SectionHeader eyebrow="For Buyers" title="Buyer Resources" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {buyerResources.map((r) => (
              <ResourceCard key={r.title} title={r.title} description={r.description} />
            ))}
          </div>
        </section>

        {/* Ad Slot */}
        <AdSlot
          placementId="resources_inline"
          title="Sponsored"
          fallbackText="Home services sponsorship available"
          size="md"
        />

        {/* Seller Resources */}
        <section>
          <SectionHeader eyebrow="For Sellers" title="Seller Resources" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {sellerResources.map((r) => (
              <ResourceCard key={r.title} title={r.title} description={r.description} />
            ))}
          </div>
        </section>

        <NewsletterCTA
          title="Get Local Homeowner & Buyer Resources"
          description="Receive checklists, market notes, resale updates, and nearby community information."
          variant="sand"
        />

        {/* Community Resources */}
        <section>
          <SectionHeader eyebrow="Community & Moving" title="Community Resources" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {communityResources.map((r) => (
              <ResourceCard key={r.title} title={r.title} description={r.description} />
            ))}
          </div>
        </section>

        {/* Business Resources */}
        <section>
          <SectionHeader eyebrow="For Local Businesses" title="Advertising Resources" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {businessResources.map((r) => (
              <ResourceCard key={r.title} title={r.title} description={r.description} />
            ))}
          </div>
        </section>

        <p className="text-xs text-[#64748B] text-center italic">
          Resource summaries are provided for informational purposes only. All property details,
          HOA information, school assignments, and community details should be independently verified.
        </p>
      </div>
    </div>
  );
}
