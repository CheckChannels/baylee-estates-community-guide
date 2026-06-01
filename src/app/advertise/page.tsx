import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { AdvertisingPackages } from "@/components/advertising/AdvertisingPackages";
import { AdvertiserSignupForm } from "@/components/forms/AdvertiserSignupForm";
import { SponsoredDisclosure } from "@/components/advertising/SponsoredDisclosure";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { NewsletterCTA } from "@/components/marketing/NewsletterCTA";
import { businessCategories } from "@/data/advertisingData";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Advertise on the Baylee Estates Community Guide",
  description:
    "Promote your local business to Baylee Estates homeowners, buyers, sellers, and people researching the Aynor and Galivants Ferry area.",
};

const whyCards = [
  "Reach local homeowners in Baylee Estates",
  "Connect with buyers actively researching the neighborhood",
  "Promote home services, restaurants, lenders, insurance, moving companies",
  "Sponsor helpful community resources",
  "Visible on neighborhood-specific pages",
  "Connect with buyers from Conway, Myrtle Beach, and the Grand Strand",
  "Newsletter sponsorships reaching community update subscribers",
  "Clearly labeled — no misleading ads",
];

const placementExamples = [
  { name: "Homepage Sponsor Card", location: "Homepage — Local Partners section", size: "Card" },
  { name: "Sidebar Sponsored Card", location: "Homes for Sale or Community page", size: "Sidebar" },
  { name: "Resource Page Sponsor", location: "Resources page — inline", size: "Card" },
  { name: "Local Business Directory", location: "Local Business Directory listing", size: "Directory card" },
  { name: "Footer Sponsor Strip", location: "All pages — footer area", size: "Strip" },
  { name: "Newsletter Mention", location: "Community update email", size: "Inline mention" },
];

export default function AdvertisePage() {
  return (
    <div>
      <Hero
        title="Advertise to Baylee Estates Homeowners & Local Home Buyers"
        subtitle="Promote your local business to people researching Baylee Estates, Aynor, Galivants Ferry, Conway, and the surrounding Grand Strand area."
        primaryLabel="Request Advertising Info"
        primaryHref="#advertiser-form"
        secondaryLabel="View Ad Packages"
        secondaryHref="#packages"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* Why advertise */}
        <section>
          <SectionHeader
            title="Why Advertise Here?"
            subtitle="Reach people at the moment they're researching homes, planning a move, or settling into a new neighborhood."
          />
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {whyCards.map((card) => (
              <div key={card} className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-sm flex gap-3 items-start">
                <CheckCircle className="w-5 h-5 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-[#64748B]">{card}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section id="packages">
          <SectionHeader
            title="Advertising Packages"
            subtitle="Choose the placement that fits your business goals and budget. Prices are placeholders — contact us for current rates."
          />
          <div className="mt-6">
            <AdvertisingPackages />
          </div>
        </section>

        {/* Business categories */}
        <section>
          <SectionHeader
            title="Business Categories Welcome"
            subtitle="We welcome local businesses in these categories and more."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {businessCategories.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1.5 rounded-full text-sm font-medium bg-white border border-[#E2E8F0] text-[#102A43] shadow-sm"
              >
                {cat}
              </span>
            ))}
          </div>
        </section>

        {/* Placement examples */}
        <section>
          <SectionHeader title="Example Ad Placements" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {placementExamples.map((ex) => (
              <div key={ex.name} className="bg-[#FAF7F1] rounded-xl border-2 border-dashed border-[#E2E8F0] p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-[#102A43] text-sm">{ex.name}</p>
                  <SponsoredDisclosure />
                </div>
                <p className="text-xs text-[#64748B]">{ex.location}</p>
                <span className="self-start text-xs bg-white border border-[#E2E8F0] rounded px-2 py-0.5 text-[#64748B]">{ex.size}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Signup Form */}
        <section id="advertiser-form" className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8">
          <SectionHeader
            title="Request Advertising Information"
            subtitle="Tell us about your business and the placement you're interested in. We'll follow up with current availability and pricing."
          />
          <div className="mt-6">
            <AdvertiserSignupForm />
          </div>
        </section>

        {/* Advertiser newsletter CTA */}
        <NewsletterCTA
          title="Want to know when new advertising placements open?"
          description="Join the advertiser updates list for sponsorship availability, neighborhood site launches, and local marketing opportunities."
          ctaLabel="Ask About Newsletter Sponsorship"
          variant="sand"
        />

        <DisclaimerBox text="Advertising does not imply endorsement. Sponsored placements are paid promotional opportunities. The site owner may review advertisers before publication. All sponsored content is clearly labeled." />
      </div>
    </div>
  );
}
