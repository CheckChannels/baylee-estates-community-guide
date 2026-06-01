import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact About Baylee Estates | Homes, Updates & Advertising",
  description:
    "Contact Vansant Realty Group about Baylee Estates homes for sale, seller opportunities, community updates, or advertising.",
};

const steps = [
  "We review your Baylee Estates question.",
  "We check current resale availability or market information.",
  "We follow up with next steps.",
];

export default function ContactPage() {
  return (
    <div>
      <Hero
        title="Contact About Baylee Estates"
        subtitle="Ask about current homes for sale, resale activity, seller opportunities, community updates, or local advertising."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Form */}
          <div className="lg:col-span-2">
            <SectionHeader
              title="Send Us a Message"
              subtitle="We'll follow up about Baylee Estates availability, market information, or advertising."
            />
            <div className="mt-6 bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-8">
              <ContactForm sourcePage="contact" />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Contact card */}
            <div className="bg-[#102A43] text-white rounded-xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#4db893] mb-3">Presented By</p>
              <p className="text-lg font-bold mb-1">{siteConfig.brokerageName}</p>
              <p className="text-sm text-slate-300 mb-5">
                Serving Baylee Estates and the Myrtle Beach / Horry County / Georgetown County
                and southeastern Brunswick County area.
              </p>
              <div className="space-y-3">
                <a href={siteConfig.phoneHref} className="flex items-center gap-2 text-sm text-white hover:text-[#4db893] transition-colors">
                  <Phone className="w-4 h-4" /> {siteConfig.phone}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-white hover:text-[#4db893] transition-colors">
                  <Mail className="w-4 h-4" /> {siteConfig.email}
                </a>
                <div className="flex items-start gap-2 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /> {siteConfig.addressLabel}
                </div>
              </div>
            </div>

            {/* What happens next */}
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm">
              <h3 className="font-bold text-[#102A43] mb-4">What Happens Next?</h3>
              <ol className="space-y-3">
                {steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#E8F3EF] text-[#2F5D50] text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#64748B]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Business CTA */}
            <div className="bg-[#F3E9D8] rounded-xl border border-[#e0d0b0] p-5">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-[#2F5D50]" />
                <p className="font-semibold text-[#102A43] text-sm">Local Business?</p>
              </div>
              <p className="text-sm text-[#64748B] mb-3">
                Interested in advertising to Baylee Estates homeowners and buyers?
              </p>
              <Link href="/advertise" className="text-sm font-semibold text-[#D66A4A] hover:underline">
                Visit the Advertise page →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
