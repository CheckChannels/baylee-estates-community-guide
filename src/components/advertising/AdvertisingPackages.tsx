import React from "react";
import { CheckCircle } from "lucide-react";
import { advertisingPackages } from "@/data/advertisingData";
import { Button } from "@/components/ui/Button";

export function AdvertisingPackages() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {advertisingPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`rounded-xl border p-6 flex flex-col gap-4 ${
              pkg.highlight
                ? "border-[#2F5D50] bg-[#E8F3EF] shadow-md"
                : "border-[#E2E8F0] bg-white shadow-sm"
            }`}
          >
            {pkg.highlight && (
              <span className="self-start text-xs font-bold uppercase tracking-wide text-[#2F5D50] bg-white px-2 py-0.5 rounded-full border border-[#b2d8c8]">
                Popular
              </span>
            )}
            <div>
              <h3 className="text-lg font-bold text-[#102A43]">{pkg.name}</h3>
              <p className="text-xl font-bold text-[#D66A4A] mt-1">{pkg.priceLabel}</p>
              <p className="text-xs text-[#64748B] mt-0.5">Placeholder pricing — contact for details</p>
            </div>
            <p className="text-sm text-[#64748B]">{pkg.description}</p>
            <ul className="space-y-2 flex-1">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[#102A43]">
                  <CheckCircle className="w-4 h-4 text-[#2F5D50] mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Button variant={pkg.highlight ? "primary" : "outline"} href="/advertise" fullWidth>
              Request Info
            </Button>
          </div>
        ))}
      </div>
      <p className="text-xs text-[#64748B] mt-6 text-center">
        Pricing shown is a placeholder. Contact the site owner for current rates and availability.
        All sponsored placements are clearly labeled and do not imply endorsement.
      </p>
    </section>
  );
}
