export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatSqft(sqft: number): string {
  return new Intl.NumberFormat("en-US").format(sqft) + " sq ft";
}

export function formatId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
