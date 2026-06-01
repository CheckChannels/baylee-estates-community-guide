import React from "react";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Completed single-family home community with 61 homesites",
  "Single-loop neighborhood on Baylee Circle in Galivants Ferry",
  "Quiet rural setting near Aynor with convenient regional access",
  "Approximately 1,300–2,300+ sq ft homes built 2020–2023",
  "Current opportunities are generally resale homes — availability varies",
  "Convenient access to Highway 501, Highway 22, and Conway",
];

export function CommunityOverview() {
  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#2F5D50] mb-3">
              About the Community
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#102A43] mb-5">
              A Completed Neighborhood Near Aynor
            </h2>
            <p className="text-[#64748B] leading-relaxed mb-5">
              Baylee Estates is a single-family home community located on Baylee Circle in
              Galivants Ferry, South Carolina — near the town of Aynor in Horry County. The
              community sits directly off Floyd Page Road and is contained within a single loop,
              giving it a quiet, close-knit character.
            </p>
            <p className="text-[#64748B] leading-relaxed mb-5">
              Built by Creekside Homes starting in the early 2020s, Baylee Estates is described
              as a completed community with 61 homesites. Current opportunities are generally
              resale homes, so availability, pricing, and features vary by property.
            </p>
            <p className="text-[#64748B] leading-relaxed">
              The location offers a rural setting with practical access to Highway 501 and
              Highway 22, putting Aynor, Conway, and the broader Myrtle Beach / Grand Strand
              area within comfortable reach.
            </p>
          </div>
          <div>
            <div className="bg-[#FAF7F1] rounded-2xl p-6 border border-[#E2E8F0]">
              <h3 className="font-bold text-[#102A43] mb-4 text-lg">Community Highlights</h3>
              <ul className="space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-[#64748B]">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
