import type { Metadata } from "next";
import Link from "next/link";
import {
  Home,
  TrendingUp,
  List,
  Bell,
  Megaphone,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { Hero } from "@/components/community/Hero";
import { QuickFactsGrid } from "@/components/community/QuickFactsGrid";
import { CommunityOverview } from "@/components/community/CommunityOverview";
import { ListingCard } from "@/components/community/ListingCard";
import { BuilderHistoryCard } from "@/components/community/BuilderHistoryCard";
import { FAQAccordion } from "@/components/community/FAQAccordion";
import { LocationPanel } from "@/components/community/LocationPanel";
import { NewsletterCTA } from "@/components/marketing/NewsletterCTA";
import { CTASection } from "@/components/ui/CTASection";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { AdSlot } from "@/components/advertising/AdSlot";
import { SponsoredDisclosure } from "@/components/advertising/SponsoredDisclosure";
import { exampleListings } from "@/data/listingData";
import { sampleAdvertisers } from "@/data/advertisingData";
import { faqItems } from "@/data/communityData";

export const metadata: Metadata = {
  title: "Baylee Estates Homes & Community Guide | Galivants Ferry, SC",
  description:
    "Explore Baylee Estates homes, community details, location information, builder history, local resources, and updates near Aynor and Galivants Ferry, South Carolina.",
};

const intentCards = [
  { icon: Home, label: "I'm interested in buying", href: "/homes-for-sale", color: "bg-[#E8F3EF]", iconColor: "text-[#2F5D50]" },
  { icon: TrendingUp, label: "I'm thinking about selling", href: "/contact", color: "bg-[#F3E9D8]", iconColor: "text-[#7a5c30]" },
  { icon: List, label: "I want current listings", href: "/homes-for-sale", color: "bg-[#E8F3EF]", iconColor: "text-[#2F5D50]" },
  { icon: Bell, label: "I want community updates", href: "/newsletter", color: "bg-[#fde8e0]", iconColor: "text-[#D66A4A]" },
  { icon: Megaphone, label: "I'm a local business interested in advertising", href: "/advertise", color: "bg-[#EEF2FF]", iconColor: "text-indigo-600" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <Hero
        eyebrow="Baylee Estates • Galivants Ferry / Aynor Area"
        title="Baylee Estates Homes & Community Guide"
        subtitle="Explore homes, neighborhood details, builder history, location information, local resources, and community updates for Baylee Estates near Aynor and Galivants Ferry, South Carolina."
        primaryLabel="View Homes for Sale"
        primaryHref="/homes-for-sale"
        secondaryLabel="Ask About Baylee Estates"
        secondaryHref="/contact"
        trustNote="Completed single-family home community • Resale availability varies • Verify all property details"
        quickFacts={[
          { label: "Homesites", value: "61" },
          { label: "Completed", value: "2023" },
          { label: "Builder", value: "Creekside Homes" },
          { label: "Near", value: "Aynor & Hwy 501" },
        ]}
      />

      {/* Intent Cards */}
      <section className="py-10 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {intentCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href + card.label}
                  href={card.href}
                  className={`${card.color} rounded-xl p-4 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow border border-white/60 group`}
                >
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>
                  <p className="text-xs font-semibold text-[#102A43] leading-snug">{card.label}</p>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:translate-x-1 transition-transform" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <QuickFactsGrid />

      {/* Homes Preview */}
      <section className="py-14 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2F5D50] mb-2">Homes for Sale</p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#102A43]">Baylee Estates Listing Examples</h2>
              <p className="text-[#64748B] mt-2 max-w-xl">
                Baylee Estates is a completed community — current opportunities are generally resale homes.
                The listings below are manually entered examples only.
              </p>
            </div>
            <Link href="/homes-for-sale" className="text-[#2F5D50] font-semibold hover:underline whitespace-nowrap flex items-center gap-1">
              All homes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <DisclaimerBox
            text="Listings shown are examples or manually entered information. They are not live MLS listings. Contact us for current Baylee Estates resale availability."
            className="mb-6"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {exampleListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/homes-for-sale"
              className="inline-flex items-center gap-2 bg-[#D66A4A] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#c05c3d] transition-colors text-base"
            >
              Request Current Baylee Estates Listings
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsletterCTA />
        </div>
      </section>

      {/* Community Overview */}
      <CommunityOverview />

      {/* Location */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2F5D50] mb-3">Location</p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-5">
                Baylee Circle, Galivants Ferry, SC
              </h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Near downtown Aynor — approximately 5 minutes",
                  "Access to Highway 501 for regional travel",
                  "Highway 22 less than 10 minutes away",
                  "Conway approximately 20 minutes",
                  "Myrtle Beach and Grand Strand approximately 40–45 minutes",
                  "I-95 approximately 30 minutes",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[#64748B]">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#64748B] italic">
                Drive times are approximate and vary by route, traffic, and conditions.
              </p>
            </div>
            <LocationPanel />
          </div>
        </div>
      </section>

      {/* Builder History */}
      <section className="py-14 bg-[#FAF7F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <BuilderHistoryCard />
          </div>
        </div>
      </section>

      {/* Local Partners / Ad Strip */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#2F5D50] mb-2">Local Services</p>
              <h2 className="text-2xl font-bold text-[#102A43]">Local Services for Baylee Estates Homeowners</h2>
            </div>
            <Link href="/advertise" className="text-sm font-semibold text-[#D66A4A] hover:underline whitespace-nowrap">
              Advertise your local business →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sampleAdvertisers.slice(0, 8).map((adv) => (
              <div key={adv.id} className="bg-[#FAF7F1] rounded-xl border-2 border-dashed border-[#E2E8F0] p-4 flex flex-col gap-2 items-center text-center">
                <SponsoredDisclosure />
                <p className="text-xs font-semibold text-[#102A43]">{adv.category}</p>
                <p className="text-xs text-[#64748B]">{adv.businessName}</p>
                <Link href="/advertise" className="text-xs text-[#2F5D50] font-medium hover:underline">Claim →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-14 bg-[#FAF7F1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion items={faqItems.slice(0, 6)} />
          <div className="mt-6 text-center">
            <Link href="/community" className="text-[#2F5D50] font-semibold hover:underline text-sm">
              More community questions →
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CTASection
            title="Want current Baylee Estates home availability?"
            description="Tell us what you're looking for and we'll help you check current resale opportunities, pricing, and neighborhood details."
            primaryLabel="Request Current Listings"
            primaryHref="/homes-for-sale"
            secondaryLabel="Ask a Question"
            secondaryHref="/contact"
            variant="green"
          />
        </div>
      </section>
    </div>
  );
}
