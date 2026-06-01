import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy | Baylee Estates Community Guide",
  description: "Privacy policy for the Baylee Estates Community Guide website.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-[#102A43] mb-4">Privacy Policy</h1>
      <p className="text-sm text-[#64748B] mb-8">Last updated: {siteConfig.lastUpdated}</p>

      <div className="prose prose-slate max-w-none space-y-8 text-[#64748B] leading-relaxed">

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Overview</h2>
          <p>
            This is a general privacy policy placeholder for the Baylee Estates Community Guide
            website. This site is a demonstration / informational guide. Before this site is used
            in production, this privacy policy should be reviewed and replaced with an
            attorney-reviewed privacy policy appropriate for the site&apos;s actual data practices,
            jurisdiction, and applicable laws.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Demo Data Storage</h2>
          <p>
            In its current demo form, this website stores form submission data (contact inquiries,
            listing inquiries, advertiser inquiries, and newsletter signups) locally in your
            browser&apos;s localStorage. No data is transmitted to a server, external service, or
            CRM in the demo version. This data remains on your device and is not shared.
          </p>
          <p className="mt-3">
            In production, form submissions would be connected to a CRM, email platform, or
            backend service. At that point, a full and accurate privacy policy disclosing all
            data collection, use, and storage practices must be in place.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Newsletter Consent</h2>
          <p>
            Newsletter signup forms on this site include an explicit consent checkbox. Users who
            complete the newsletter signup form agree to receive email updates about Baylee
            Estates, nearby communities, real estate availability, and local resources. Users
            can unsubscribe at any time. In the demo version, no emails are sent.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Advertising Inquiry Data</h2>
          <p>
            Advertiser inquiry form submissions are stored locally in the browser in this demo
            version and are not transmitted externally. In production, this data would be shared
            with the site owner or advertising management system.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Third-Party Services</h2>
          <p>
            This demo site does not use live third-party analytics, advertising networks, or
            tracking pixels. In production, third-party services may be added and should be
            disclosed in an updated privacy policy.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#102A43] mb-3">Contact</h2>
          <p>
            Questions about this privacy policy can be directed to {siteConfig.brokerageName} at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-[#2F5D50] hover:underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>

        <div className="bg-[#F3E9D8] border border-[#e0d0b0] rounded-xl p-5 text-sm text-[#5c4020]">
          <strong>Important:</strong> This is a placeholder privacy policy for demonstration
          purposes only. Replace with an attorney-reviewed privacy policy before using this
          site in production.
        </div>
      </div>
    </div>
  );
}
