export interface CommunityProfile {
  name: string;
  slug: string;
  addressLabel: string;
  city: string;
  state: string;
  zip: string;
  county: string;
  nearbyAreas: string[];
  description: string;
  status: string;
  developmentStarted: string;
  developmentCompleted: string;
  homesiteCount: number;
  builderName: string;
  builderHistory: string;
  homeSizeMin?: number;
  homeSizeMax?: number;
  originalPriceNote?: string;
  currentPriceNote: string;
  locationHighlights: string[];
  communityHighlights: string[];
  utilitiesNotes?: string;
  hoaNotes?: string;
  schoolNotes?: string;
  disclaimer: string;
}

export interface Listing {
  id: string;
  address: string;
  status: string;
  price?: number;
  priceLabel: string;
  beds?: number;
  baths?: number;
  sqft?: number;
  lotSize?: string;
  garage?: string;
  yearBuilt?: number;
  propertyType: string;
  imageUrl?: string;
  description: string;
  features: string[];
  sourceNote: string;
  lastUpdated: string;
  isExample: boolean;
}

export interface Advertiser {
  id: string;
  businessName: string;
  category: string;
  description: string;
  phone?: string;
  website?: string;
  imageUrl?: string;
  placement: string;
  isSponsored: boolean;
  status: "active" | "inactive" | "placeholder";
}

export interface AdPlacement {
  id: string;
  name: string;
  slug: string;
  description: string;
  location: string;
  dimensions?: string;
  monthlyPriceLabel: string;
  available: boolean;
  recommendedFor: string[];
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  interestType: string;
  budget?: string;
  timeframe?: string;
  createdAt: string;
  sourcePage: string;
}

export interface AdvertiserInquiry {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  businessCategory: string;
  serviceArea?: string;
  desiredPlacements: string[];
  monthlyBudget?: string;
  message: string;
  wantsAdvertisingUpdates: boolean;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  zipCode?: string;
  interests: string[];
  preferredCommunities: string[];
  preferredAreas: string[];
  buyerOrSellerIntent:
    | "buying"
    | "selling"
    | "both"
    | "just-researching"
    | "local-homeowner"
    | "local-business";
  timeframe?: string;
  budgetRange?: string;
  wantsBayleeUpdates: boolean;
  wantsNewCommunityUpdates: boolean;
  wantsMarketUpdates: boolean;
  wantsAdvertisingInfo: boolean;
  consentToEmail: boolean;
  createdAt: string;
  sourcePage: string;
}

export interface AdvertisingPackage {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
