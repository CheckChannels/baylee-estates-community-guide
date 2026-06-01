import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use | Baylee Estates Community Guide",
  description: "Terms of use for the Baylee Estates Community Guide website.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-[#102A43] mb-4">Terms of Use</h1>
      <p className="text-sm text-[#64748B] mb-8">Last updated: {siteConfig.lastUpdated}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-[#64748B] leading-relaxed">

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Informational Use Only</h2>
          <p>
            The Baylee Estates Community Guide is an informational website. Content on this site
            is provided as a general reference only and does not constitute legal, financial,
            or real estate advice. All property information, pricing, availability, HOA details,
            school assignments, and community details should be independently verified before
            making any purchase, sale, or other decision.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Real Estate Verification Disclaimer</h2>
          <p>
            Listing information shown on this site may be example or manually entered data unless
            a live MLS/IDX integration is in place. No listing information is guaranteed to be
            accurate, complete, or current. Contact the site owner or a licensed real estate
            professional to verify current availability, pricing, property condition, and all
            relevant details before making any decisions.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Advertising Disclaimer</h2>
          <p>
            Sponsored placements and advertisements on this website are paid promotional
            opportunities. Advertising does not imply endorsement of any advertiser, product,
            service, or business by the site owner or {siteConfig.brokerageName}. The site
            owner may review advertisers before publication.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">No Guarantee of Accuracy</h2>
          <p>
            While reasonable efforts are made to provide accurate and up-to-date information,
            no guarantee of accuracy, completeness, or timeliness is made. Community details,
            HOA information, school assignments, pricing, availability, builder history, and
            other content may change without notice.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Not an Official HOA Website</h2>
          <p>
            This website is not an official HOA website for Baylee Estates unless otherwise
            stated. HOA dues, restrictions, management contact, and included services should
            be verified directly with the HOA, seller, listing agent, or closing attorney.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">No Endorsement of Advertisers</h2>
          <p>
            The presence of any advertiser or sponsored placement on this website does not
            constitute an endorsement of that business, its products, services, or
            representations. Users should independently verify any business before engaging
            its services.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Contact</h2>
          <p>
            Questions about these terms can be directed to {siteConfig.brokerageName} at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-[#2F5D50] hover:underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>

        <div className="bg-[#F3E9D8] border border-[#e0d0b0] rounded-xl p-5 text-sm text-[#5c4020]">
          <strong>Important:</strong> This is a placeholder terms of use for demonstration
          purposes only. Replace with attorney-reviewed terms of use before using this site
          in production.
        </div>
      </div>
    </div>
  );
}
