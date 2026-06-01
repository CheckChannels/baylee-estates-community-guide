"use client";

import React, { useState } from "react";
import { appendLocalStorageItem, STORAGE_KEYS } from "@/utils/storage";
import { isValidEmail } from "@/utils/validation";
import { formatId } from "@/utils/format";
import type { NewsletterSubscriber } from "@/types";

export function CompactFooterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }
    const sub: NewsletterSubscriber = {
      id: formatId(),
      email,
      interests: ["baylee-availability"],
      preferredCommunities: ["baylee-estates"],
      preferredAreas: [],
      buyerOrSellerIntent: "just-researching",
      wantsBayleeUpdates: true,
      wantsNewCommunityUpdates: false,
      wantsMarketUpdates: false,
      wantsAdvertisingInfo: false,
      consentToEmail: true,
      createdAt: new Date().toISOString(),
      sourcePage: "footer",
    };
    appendLocalStorageItem(STORAGE_KEYS.newsletterSubscribers, sub);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-sm text-[#4db893] font-medium">
        Thanks — you&apos;re on the update list.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2" noValidate>
      <label htmlFor="footer-email" className="sr-only">
        Email address
      </label>
      <input
        id="footer-email"
        type="email"
        value={email}
        onChange={(e) => { setEmail(e.target.value); setError(""); }}
        placeholder="Email address"
        className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#4db893] focus:border-transparent"
        required
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
      <button
        type="submit"
        className="w-full px-4 py-2 bg-[#2F5D50] hover:bg-[#264d42] text-white text-sm font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#2F5D50] focus:ring-offset-2 focus:ring-offset-[#102A43]"
      >
        Sign Up
      </button>
    </form>
  );
}
