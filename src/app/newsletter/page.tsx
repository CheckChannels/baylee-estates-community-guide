import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { NewsletterSignup } from "@/components/forms/NewsletterSignup";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Bell, TrendingUp, Home, MapPin, Briefcase, BookOpen, Star, Megaphone } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Baylee Estates Updates & Community Newsletter | Galivants Ferry SC",
  description:
    "Sign up for Baylee Estates resale availability updates, neighborhood news, local market notes, and nearby new community alerts in the Aynor and Galivants Ferry area.",
};

const updateTypes = [
  { icon: Home, label: "Baylee Estates resale availability updates" },
  { icon: TrendingUp, label: "Recent neighborhood market activity" },
  { icon: Bell, label: "Seller opportunity updates" },
  { icon: MapPin, label: "Nearby new/newer community alerts" },
  { icon: BookOpen, label: "Local area resources" },
  { icon: Star, label: "Homeowner tips" },
  { icon: Briefcase, label: "Local business and service recommendations" },
  { icon: Megaphone, label: "Advertising opportunity updates for businesses" },
];

export default function NewsletterPage() {
  return (
    <div>
      <Hero
        title="Sign Up for Baylee Estates & Local Community Updates"
        subtitle="Get occasional updates about Baylee Estates resale availability, neighborhood information, seller opportunities, and other new or newer communities near Aynor, Galivants Ferry, Conway, Myrtle Beach, and the Grand Strand."
        primaryLabel="Sign Up for Updates"
        primaryHref="#signup-form"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">

        {/* What you can receive */}
        <section>
          <SectionHeader title="What You Can Receive" align="center" />
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {updateTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div key={type.label} className="bg-white rounded-xl border border-[#E2E8F0] p-4 text-center shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#E8F3EF] flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5 text-[#2F5D50]" />
                  </div>
                  <p className="text-xs text-[#64748B] leading-snug">{type.label}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Signup Form */}
        <section id="signup-form" className="bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8">
          <SectionHeader
            title="Sign Up for Baylee Estates Updates"
            subtitle="Fill out the form below. We'll send occasional updates — no spam."
          />
          <div className="mt-6">
            <NewsletterSignup sourcePage="newsletter" />
          </div>
        </section>

        {/* Trust note */}
        <div className="text-center bg-[#E8F3EF] rounded-xl p-6 border border-[#b2d8c8]">
          <p className="text-sm text-[#2F5D50] font-medium">
            We respect your inbox. Updates are intended to be occasional and relevant.
            You can unsubscribe at any time.
          </p>
        </div>

        {/* Newsletter sponsorship note */}
        <div className="bg-[#F3E9D8] rounded-xl border border-[#e0d0b0] p-6">
          <h3 className="font-bold text-[#102A43] mb-2">Local Business Newsletter Sponsorship</h3>
          <p className="text-sm text-[#64748B] mb-4">
            Local businesses can sponsor future community update emails. Sponsored placements
            are clearly labeled and do not imply endorsement.
          </p>
          <Link
            href="/advertise"
            className="text-sm font-semibold text-[#D66A4A] hover:underline"
          >
            Ask About Newsletter Sponsorship →
          </Link>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-[#64748B] text-center italic">
          Newsletter updates are informational only. Property availability, prices, market
          activity, HOA details, school assignments, and community information should be
          independently verified.
        </p>
      </div>
    </div>
  );
}
