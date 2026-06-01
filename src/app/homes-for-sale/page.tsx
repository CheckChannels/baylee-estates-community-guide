import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { ListingCard } from "@/components/community/ListingCard";
import { ListingInquiryForm } from "@/components/forms/ListingInquiryForm";
import { NewsletterCTA } from "@/components/marketing/NewsletterCTA";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { CTASection } from "@/components/ui/CTASection";
import { AdSlot } from "@/components/advertising/AdSlot";
import { exampleListings } from "@/data/listingData";

export const metadata: Metadata = {
  title: "Baylee Estates Homes for Sale | Galivants Ferry SC",
  description:
    "Request current Baylee Estates resale availability and view example listing information for this completed single-family community near Aynor, South Carolina.",
};

export default function HomesForSalePage() {
  return (
    <div>
      <Hero
        title="Baylee Estates Homes for Sale"
        subtitle="Baylee Estates is a completed community, so current opportunities are generally resale homes. Availability can change quickly."
        primaryLabel="Request Current Listings"
        primaryHref="#inquiry-form"
        trustNote="Completed community • Resale availability • Verify all property details independently"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Availability note */}
            <div className="bg-[#E8F3EF] border border-[#b2d8c8] rounded-xl p-6">
              <h2 className="font-bold text-[#102A43] mb-2">About Current Availability</h2>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Current opportunities are generally resale homes and may change quickly. Contact
                Vansant Realty Group for the most current list of available Baylee Estates
                properties.
              </p>
            </div>

            {/* Alert CTA */}
            <NewsletterCTA
              title="Be First to Know When a Baylee Estates Home Becomes Available"
              description="Baylee Estates is a completed community, so resale opportunities can change quickly. Sign up for alerts and local availability updates."
              ctaLabel="Sign Up for Home Alerts"
            />

            {/* Listings */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#102A43]">Example Listings</h2>
              </div>
              <DisclaimerBox
                text="Listings shown are examples or manually entered information — not live MLS listings. Contact us for current Baylee Estates resale availability."
                className="mb-6"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {exampleListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            </section>

            {/* Seller CTA */}
            <CTASection
              title="Own a home in Baylee Estates?"
              description="Request a neighborhood market estimate or ask about buyer demand."
              primaryLabel="Ask About Selling"
              primaryHref="/contact"
              variant="sand"
            />

            {/* Inquiry Form */}
            <section id="inquiry-form" className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8">
              <h2 className="text-xl font-bold text-[#102A43] mb-2">Request Current Baylee Estates Listings</h2>
              <p className="text-sm text-[#64748B] mb-6">
                Fill out the form below and we&apos;ll follow up with current resale availability,
                pricing, and next steps.
              </p>
              <ListingInquiryForm />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-[#102A43] text-white rounded-xl p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#4db893] mb-3">Contact</p>
              <p className="font-bold text-lg mb-1">Vansant Realty Group</p>
              <p className="text-sm text-slate-300 mb-4">
                Serving Baylee Estates, Horry County, Georgetown County, and the Grand Strand area.
              </p>
              <a
                href="tel:+18439403609"
                className="block w-full text-center bg-[#D66A4A] hover:bg-[#c05c3d] text-white font-semibold py-3 rounded-lg transition-colors"
              >
                (843) 940-3609
              </a>
            </div>

            <AdSlot
              placementId="homes_for_sale_sidebar"
              title="Sponsored"
              fallbackText="Mortgage & home services ads available"
            />

            <div className="bg-[#F3E9D8] rounded-xl p-5 border border-[#e0d0b0]">
              <h3 className="font-bold text-[#102A43] mb-3">Verify Before You Buy</h3>
              <ul className="space-y-2 text-sm text-[#64748B]">
                {[
                  "Confirm HOA dues with seller or attorney",
                  "Verify school assignments with the district",
                  "Review any existing warranty documentation",
                  "Commission a professional home inspection",
                  "Confirm utility providers and costs",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#2F5D50] mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
