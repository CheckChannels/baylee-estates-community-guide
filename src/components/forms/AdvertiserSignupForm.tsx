"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { FormSuccessMessage } from "@/components/ui/FormSuccessMessage";
import { appendLocalStorageItem, STORAGE_KEYS } from "@/utils/storage";
import { isValidEmail, isRequired } from "@/utils/validation";
import { formatId } from "@/utils/format";
import { businessCategories, adPlacements } from "@/data/advertisingData";
import type { AdvertiserInquiry } from "@/types";

const budgetOptions = [
  { value: "under-100", label: "Under $100/mo" },
  { value: "100-250", label: "$100–$250/mo" },
  { value: "250-500", label: "$250–$500/mo" },
  { value: "500-plus", label: "$500+/mo" },
  { value: "not-sure", label: "Not sure yet" },
];

export function AdvertiserSignupForm() {
  const [form, setForm] = useState({
    businessName: "", contactName: "", email: "", phone: "", website: "",
    businessCategory: "", serviceArea: "", desiredPlacements: [] as string[],
    monthlyBudget: "", message: "", wantsAdvertisingUpdates: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function togglePlacement(id: string) {
    setForm((f) => ({
      ...f,
      desiredPlacements: f.desiredPlacements.includes(id)
        ? f.desiredPlacements.filter((p) => p !== id)
        : [...f.desiredPlacements, id],
    }));
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!isRequired(form.businessName)) errs.businessName = "Business name is required.";
    if (!isRequired(form.contactName)) errs.contactName = "Contact name is required.";
    if (!isValidEmail(form.email)) errs.email = "A valid email is required.";
    if (form.desiredPlacements.length === 0) errs.desiredPlacements = "Please select at least one placement.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const inquiry: AdvertiserInquiry = {
      id: formatId(),
      businessName: form.businessName,
      contactName: form.contactName,
      email: form.email,
      phone: form.phone || undefined,
      website: form.website || undefined,
      businessCategory: form.businessCategory,
      serviceArea: form.serviceArea || undefined,
      desiredPlacements: form.desiredPlacements,
      monthlyBudget: form.monthlyBudget || undefined,
      message: form.message,
      wantsAdvertisingUpdates: form.wantsAdvertisingUpdates,
      createdAt: new Date().toISOString(),
    };
    appendLocalStorageItem(STORAGE_KEYS.advertiserInquiries, inquiry);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <FormSuccessMessage message="Thanks — your advertising inquiry has been saved for this demo. In production, this would be sent to the site owner or CRM." />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input id="asf-bizname" label="Business Name" required value={form.businessName}
          onChange={(e) => { setForm({ ...form, businessName: e.target.value }); if (errors.businessName) setErrors({ ...errors, businessName: "" }); }}
          error={errors.businessName} placeholder="Acme Pest Control" />
        <Input id="asf-contact" label="Contact Name" required value={form.contactName}
          onChange={(e) => { setForm({ ...form, contactName: e.target.value }); if (errors.contactName) setErrors({ ...errors, contactName: "" }); }}
          error={errors.contactName} placeholder="John Doe" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input id="asf-email" label="Email" type="email" required value={form.email}
          onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: "" }); }}
          error={errors.email} placeholder="john@acmepest.com" />
        <Input id="asf-phone" label="Phone (optional)" type="tel" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(843) 555-0100" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input id="asf-website" label="Website (optional)" type="url" value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://acmepest.com" />
        <Select id="asf-category" label="Business Category"
          options={businessCategories.map((c) => ({ value: c.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label: c }))}
          value={form.businessCategory}
          onChange={(e) => setForm({ ...form, businessCategory: e.target.value })}
          placeholder="Select category" />
      </div>
      <Input id="asf-servicearea" label="Service Area (optional)" value={form.serviceArea}
        onChange={(e) => setForm({ ...form, serviceArea: e.target.value })} placeholder="Aynor, Conway, Horry County" />

      <div>
        <p className="text-sm font-medium text-[#102A43] mb-2">
          Interested in: <span className="text-[#D66A4A]">*</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {adPlacements.map((p) => (
            <Checkbox key={p.id} id={`asf-pl-${p.id}`} label={`${p.name} — ${p.monthlyPriceLabel}`}
              checked={form.desiredPlacements.includes(p.id)}
              onChange={() => { togglePlacement(p.id); if (errors.desiredPlacements) setErrors({ ...errors, desiredPlacements: "" }); }} />
          ))}
        </div>
        {errors.desiredPlacements && (
          <p className="text-sm text-red-600 mt-1" role="alert">{errors.desiredPlacements}</p>
        )}
      </div>

      <Select id="asf-budget" label="Monthly Budget (optional)" options={budgetOptions}
        value={form.monthlyBudget} onChange={(e) => setForm({ ...form, monthlyBudget: e.target.value })} placeholder="Select range" />
      <Textarea id="asf-message" label="Anything else? (optional)" value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Tell us about your business and advertising goals..." />
      <Checkbox id="asf-updates" label="I want updates about local advertising opportunities."
        checked={form.wantsAdvertisingUpdates} onChange={(checked) => setForm({ ...form, wantsAdvertisingUpdates: checked })} />

      <Button type="submit" variant="coral" size="lg" fullWidth>
        Submit Advertising Inquiry
      </Button>
    </form>
  );
}
