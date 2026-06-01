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
import type { Inquiry } from "@/types";

const intentOptions = [
  { value: "buying", label: "Buying" },
  { value: "selling", label: "Selling" },
  { value: "both", label: "Buying and Selling" },
  { value: "researching", label: "Just researching" },
];
const budgetOptions = [
  { value: "under-250k", label: "Under $250k" },
  { value: "250k-300k", label: "$250k–$300k" },
  { value: "300k-350k", label: "$300k–$350k" },
  { value: "350k-450k", label: "$350k–$450k" },
  { value: "450k-plus", label: "$450k+" },
  { value: "not-sure", label: "Not sure" },
];
const timeframeOptions = [
  { value: "immediately", label: "Immediately" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "6-12-months", label: "6–12 months" },
  { value: "not-sure", label: "Not sure" },
];

export function ListingInquiryForm({ sourcePage = "homes-for-sale" }: { sourcePage?: string }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", intent: "", budget: "", timeframe: "", message: "", newsletterOptIn: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const errs: Record<string, string> = {};
    if (!isRequired(form.name)) errs.name = "Name is required.";
    if (!isValidEmail(form.email)) errs.email = "A valid email is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const inquiry: Inquiry = {
      id: formatId(),
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      message: form.message || "Interested in Baylee Estates listings.",
      interestType: form.intent || "buying",
      budget: form.budget || undefined,
      timeframe: form.timeframe || undefined,
      createdAt: new Date().toISOString(),
      sourcePage,
    };
    appendLocalStorageItem(STORAGE_KEYS.listingInquiries, inquiry);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <FormSuccessMessage message="Thanks — your request has been saved for this demo. In production, this would be sent to the site owner or CRM." />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input id="lif-name" label="Your Name" required value={form.name}
        onChange={(e) => { setForm({ ...form, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: "" }); }}
        error={errors.name} placeholder="Jane Smith" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input id="lif-email" label="Email" type="email" required value={form.email}
          onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: "" }); }}
          error={errors.email} placeholder="jane@example.com" />
        <Input id="lif-phone" label="Phone (optional)" type="tel" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(843) 555-0100" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Select id="lif-intent" label="Buying or selling?" options={intentOptions} value={form.intent}
          onChange={(e) => setForm({ ...form, intent: e.target.value })} placeholder="Select one" />
        <Select id="lif-budget" label="Budget" options={budgetOptions} value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="Select one" />
        <Select id="lif-timeframe" label="Timeline" options={timeframeOptions} value={form.timeframe}
          onChange={(e) => setForm({ ...form, timeframe: e.target.value })} placeholder="Select one" />
      </div>
      <Textarea id="lif-message" label="Anything specific you're looking for? (optional)" value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="3 bedrooms, specific budget, move-in timeline..." />
      <Checkbox id="lif-newsletter" label="Also sign me up for Baylee Estates updates." checked={form.newsletterOptIn}
        onChange={(checked) => setForm({ ...form, newsletterOptIn: checked })} />
      <Button type="submit" variant="coral" size="lg" fullWidth>
        Request Current Listings
      </Button>
    </form>
  );
}
