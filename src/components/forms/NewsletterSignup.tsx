"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { NewsletterSuccessMessage } from "./NewsletterSuccessMessage";
import { appendLocalStorageItem, STORAGE_KEYS } from "@/utils/storage";
import { isValidEmail } from "@/utils/validation";
import { formatId } from "@/utils/format";
import {
  newsletterInterestOptions,
  preferredAreaOptions,
  buyerSellerIntentOptions,
  timeframeOptions,
  budgetRangeOptions,
} from "@/data/newsletterData";
import type { NewsletterSubscriber } from "@/types";

export function NewsletterSignup({ sourcePage = "newsletter" }: { sourcePage?: string }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    zipCode: "",
    interests: [] as string[],
    preferredAreas: [] as string[],
    buyerOrSellerIntent: "" as NewsletterSubscriber["buyerOrSellerIntent"] | "",
    timeframe: "",
    budgetRange: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function toggleArray(arr: string[], val: string): string[] {
    return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
  }

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!isValidEmail(form.email)) errs.email = "Please enter a valid email address.";
    if (!form.consent) errs.consent = "Please agree to receive updates.";
    if (form.interests.length === 0) errs.interests = "Please select at least one interest.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const sub: NewsletterSubscriber = {
      id: formatId(),
      firstName: form.firstName || undefined,
      lastName: form.lastName || undefined,
      email: form.email,
      phone: form.phone || undefined,
      zipCode: form.zipCode || undefined,
      interests: form.interests,
      preferredCommunities: form.preferredAreas.includes("baylee-estates")
        ? ["baylee-estates"]
        : [],
      preferredAreas: form.preferredAreas,
      buyerOrSellerIntent:
        (form.buyerOrSellerIntent as NewsletterSubscriber["buyerOrSellerIntent"]) ||
        "just-researching",
      timeframe: form.timeframe || undefined,
      budgetRange: form.budgetRange || undefined,
      wantsBayleeUpdates: form.interests.includes("baylee-availability"),
      wantsNewCommunityUpdates: form.interests.includes("nearby-communities"),
      wantsMarketUpdates: form.interests.includes("baylee-market"),
      wantsAdvertisingInfo: form.interests.includes("advertising-opportunities"),
      consentToEmail: form.consent,
      createdAt: new Date().toISOString(),
      sourcePage,
    };
    appendLocalStorageItem(STORAGE_KEYS.newsletterSubscribers, sub);
    setSubmitted(true);
  }

  if (submitted) return <NewsletterSuccessMessage />;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="nl-firstName"
          label="First Name"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          placeholder="Jane"
        />
        <Input
          id="nl-lastName"
          label="Last Name"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          placeholder="Smith"
        />
      </div>
      <Input
        id="nl-email"
        label="Email Address"
        type="email"
        required
        value={form.email}
        onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: "" }); }}
        error={errors.email}
        placeholder="jane@example.com"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="nl-phone"
          label="Phone (optional)"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="(843) 555-0100"
        />
        <Input
          id="nl-zip"
          label="ZIP Code (optional)"
          value={form.zipCode}
          onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
          placeholder="29544"
        />
      </div>

      {/* Interests */}
      <div>
        <p className="text-sm font-medium text-[#102A43] mb-2">
          I&apos;m interested in: <span className="text-[#D66A4A]">*</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {newsletterInterestOptions.map((opt) => (
            <Checkbox
              key={opt.value}
              id={`nl-interest-${opt.value}`}
              label={opt.label}
              checked={form.interests.includes(opt.value)}
              onChange={() =>
                setForm({ ...form, interests: toggleArray(form.interests, opt.value) })
              }
            />
          ))}
        </div>
        {errors.interests && (
          <p className="text-sm text-red-600 mt-1" role="alert">{errors.interests}</p>
        )}
      </div>

      {/* Preferred areas */}
      <div>
        <p className="text-sm font-medium text-[#102A43] mb-2">Preferred areas (optional):</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {preferredAreaOptions.map((opt) => (
            <Checkbox
              key={opt.value}
              id={`nl-area-${opt.value}`}
              label={opt.label}
              checked={form.preferredAreas.includes(opt.value)}
              onChange={() =>
                setForm({ ...form, preferredAreas: toggleArray(form.preferredAreas, opt.value) })
              }
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select
          id="nl-intent"
          label="I am..."
          options={buyerSellerIntentOptions}
          value={form.buyerOrSellerIntent}
          onChange={(e) => setForm({ ...form, buyerOrSellerIntent: e.target.value as NewsletterSubscriber["buyerOrSellerIntent"] })}
          placeholder="Select one"
        />
        <Select
          id="nl-timeframe"
          label="Timeline (optional)"
          options={timeframeOptions}
          value={form.timeframe}
          onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
          placeholder="Select one"
        />
        <Select
          id="nl-budget"
          label="Budget (optional)"
          options={budgetRangeOptions}
          value={form.budgetRange}
          onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
          placeholder="Select one"
        />
      </div>

      <Checkbox
        id="nl-consent"
        checked={form.consent}
        onChange={(checked) => { setForm({ ...form, consent: checked }); if (errors.consent) setErrors({ ...errors, consent: "" }); }}
        error={errors.consent}
        label={
          <span>
            I agree to receive email updates about Baylee Estates, nearby communities, real
            estate availability, and local resources. I can unsubscribe at any time.{" "}
            <span className="text-[#D66A4A]">*</span>
          </span>
        }
      />

      <Button type="submit" variant="coral" size="lg" fullWidth>
        Sign Up for Updates
      </Button>

      <p className="text-xs text-[#64748B] text-center">
        Newsletter updates are informational only. Property availability, prices, market
        activity, HOA details, and community information should be independently verified.
      </p>
    </form>
  );
}
