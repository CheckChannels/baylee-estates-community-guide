"use client";

export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getLocalStorageArray<T>(key: string): T[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export function saveLocalStorageArray<T>(key: string, value: T[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable
  }
}

export function appendLocalStorageItem<T>(key: string, item: T): void {
  const existing = getLocalStorageArray<T>(key);
  saveLocalStorageArray(key, [...existing, item]);
}

export const STORAGE_KEYS = {
  contactInquiries: "baylee_contact_inquiries",
  listingInquiries: "baylee_listing_inquiries",
  advertiserInquiries: "baylee_advertiser_inquiries",
  newsletterSubscribers: "baylee_newsletter_subscribers",
  newsletterPreferences: "baylee_newsletter_preferences",
};
