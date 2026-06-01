import type { Metadata } from "next";
import { Hero } from "@/components/community/Hero";
import { LocationPanel } from "@/components/community/LocationPanel";
import { NewsletterCTA } from "@/components/marketing/NewsletterCTA";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { MapPin, Navigation } from "lucide-react";

export const metadata: Metadata = {
  title: "Baylee Estates Location | Baylee Circle, Galivants Ferry SC",
  description:
    "Explore the Baylee Estates location near Aynor, Floyd Page Road, Highway 501, Highway 22, Conway, and Myrtle Beach.",
};

const nearbyAreas = [
  { name: "Aynor", note: "~5 min — small town with local shops and dining" },
  { name: "Galivants Ferry", note: "Mailing address — rural community area" },
  { name: "Conway", note: "~20 min — Horry County seat with expanded amenities" },
  { name: "Myrtle Beach", note: "~40 min — Grand Strand hub, shopping, healthcare" },
  { name: "Grand Strand beaches", note: "~45 min — Atlantic coastline" },
  { name: "I-95", note: "~30 min — major regional interstate access" },
];

const roads = [
  { name: "Floyd Page Road", note: "Direct access to Baylee Estates" },
  { name: "Highway 501", note: "Primary corridor to Conway and Myrtle Beach" },
  { name: "Highway 22", note: "Less than 10 minutes — fast route to Conway and coast" },
  { name: "I-95", note: "Approximately 30 minutes — major interstate" },
];

export default function LocationPage() {
  return (
    <div>
      <Hero
        title="Baylee Estates Location"
        subtitle="Baylee Circle, Galivants Ferry, SC 29544 — near Aynor, Floyd Page Road, Highway 501, and Highway 22."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* Map + Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionHeader
              title="Where Is Baylee Estates?"
              subtitle="Baylee Estates sits directly off Floyd Page Road in Galivants Ferry, SC — near the town of Aynor in Horry County."
            />
            <div className="mt-6 space-y-4 text-[#64748B] text-sm leading-relaxed">
              <p>
                The community is addressed with a Galivants Ferry mailing address and is within a
                short drive of downtown Aynor. The single-loop neighborhood (Baylee Circle) has a
                quiet rural character while remaining practical for regional commutes.
              </p>
              <p>
                Highway 501 is accessible within minutes, connecting residents to Conway and the
                broader Myrtle Beach and Grand Strand area. Highway 22 — less than 10 minutes
                away — provides a faster route to Conway and the coast.
              </p>
            </div>
          </div>
          <LocationPanel />
        </div>

        {/* Nearby areas */}
        <section>
          <SectionHeader title="Nearby Areas" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nearbyAreas.map((area) => (
              <div key={area.name} className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-sm flex gap-3">
                <MapPin className="w-5 h-5 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[#102A43]">{area.name}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{area.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Road access */}
        <section>
          <SectionHeader title="Road Access" />
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {roads.map((road) => (
              <div key={road.name} className="bg-[#FAF7F1] rounded-xl border border-[#E2E8F0] p-5 flex gap-3">
                <Navigation className="w-5 h-5 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-[#102A43]">{road.name}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{road.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lifestyle */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-8">
          <h2 className="text-xl font-bold text-[#102A43] mb-4">Lifestyle Context</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#64748B] leading-relaxed">
            <div>
              <p className="font-semibold text-[#102A43] mb-2">Rural Setting</p>
              <p>Baylee Estates offers a quiet, small-town setting near Aynor — away from the
              congestion of larger coastal markets while remaining connected to the region.</p>
            </div>
            <div>
              <p className="font-semibold text-[#102A43] mb-2">Regional Access</p>
              <p>Conway and the Myrtle Beach area are within a reasonable drive, providing access
              to healthcare, dining, employment, entertainment, and Grand Strand beaches.</p>
            </div>
            <div>
              <p className="font-semibold text-[#102A43] mb-2">Aynor Area Amenities</p>
              <p>The town of Aynor is nearby with local dining, services, and community
              character typical of small Horry County towns.</p>
            </div>
            <div>
              <p className="font-semibold text-[#102A43] mb-2">I-95 Access</p>
              <p>For travel or regional commuting, I-95 is approximately 30 minutes
              away — providing connectivity to broader Southeast destinations.</p>
            </div>
          </div>
        </section>

        <NewsletterCTA
          title="Interested in the Aynor / Galivants Ferry Area?"
          description="Get updates about Baylee Estates and other communities near Aynor, Galivants Ferry, Conway, and the Grand Strand."
          variant="sand"
        />

        <DisclaimerBox text="Drive times are approximate and vary by route, traffic, road conditions, and season. Verify location details independently." />
      </div>
    </div>
  );
}
