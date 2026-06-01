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

const interestOptions = [
  { value: "buying", label: "Buying in Baylee Estates" },
  { value: "selling", label: "Selling in Baylee Estates" },
  { value: "listings", label: "Current listings" },
  { value: "community-info", label: "Community information" },
  { value: "newsletter", label: "Newsletter updates" },
  { value: "advertising", label: "Advertising" },
  { value: "other", label: "Other" },
];

const timeframeOptions = [
  { value: "immediately", label: "Immediately" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "6-12-months", label: "6–12 months" },
  { value: "not-sure", label: "Not sure" },
];

const budgetOptions = [
  { value: "under-250k", label: "Under $250k" },
  { value: "250k-300k", label: "$250k–$300k" },
  { value: "300k-350k", label: "$300k–$350k" },
  { value: "350k-450k", label: "$350k–$450k" },
  { value: "450k-plus", label: "$450k+" },
  { value: "not-sure", label: "Not sure" },
];

export function ContactForm({ sourcePage = "contact" }: { sourcePage?: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interestType: "",
    budget: "",
    timeframe: "",
    message: "",
    newsletterOptIn: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const errs: Record<string, string> = {};
    if (!isRequired(form.name)) errs.name = "Name is required.";
    if (!isValidEmail(form.email)) errs.email = "A valid email is required.";
    if (!isRequired(form.message)) errs.message = "Please add a message.";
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
      message: form.message,
      interestType: form.interestType || "general",
      budget: form.budget || undefined,
      timeframe: form.timeframe || undefined,
      createdAt: new Date().toISOString(),
      sourcePage,
    };
    appendLocalStorageItem(STORAGE_KEYS.contactInquiries, inquiry);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <FormSuccessMessage
        message="Thanks — your request has been saved for this demo. In production, this would be sent to the site owner or CRM."
        secondaryLabel="Request Current Homes for Sale"
        secondaryHref="/homes-for-sale"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Input
        id="cf-name"
        label="Your Name"
        required
        value={form.name}
        onChange={(e) => { setForm({ ...form, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: "" }); }}
        error={errors.name}
        placeholder="Jane Smith"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="cf-email"
          label="Email"
          type="email"
          required
          value={form.email}
          onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: "" }); }}
          error={errors.email}
          placeholder="jane@example.com"
        />
        <Input
          id="cf-phone"
          label="Phone (optional)"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="(843) 555-0100"
        />
      </div>
      <Select
        id="cf-interest"
        label="I'm interested in..."
        options={interestOptions}
        value={form.interestType}
        onChange={(e) => setForm({ ...form, interestType: e.target.value })}
        placeholder="Select one"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          id="cf-budget"
          label="Budget (optional)"
          options={budgetOptions}
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          placeholder="Select one"
        />
        <Select
          id="cf-timeframe"
          label="Timeline (optional)"
          options={timeframeOptions}
          value={form.timeframe}
          onChange={(e) => setForm({ ...form, timeframe: e.target.value })}
          placeholder="Select one"
        />
      </div>
      <Textarea
        id="cf-message"
        label="Message"
        required
        value={form.message}
        onChange={(e) => { setForm({ ...form, message: e.target.value }); if (errors.message) setErrors({ ...errors, message: "" }); }}
        error={errors.message}
        placeholder="Tell us what you're looking for..."
      />
      <Checkbox
        id="cf-newsletter"
        label="Also sign me up for Baylee Estates and nearby community updates."
        checked={form.newsletterOptIn}
        onChange={(checked) => setForm({ ...form, newsletterOptIn: checked })}
      />
      <Button type="submit" variant="coral" size="lg" fullWidth>
        Send Message
      </Button>
    </form>
  );
}
