import type { Metadata } from "next";

export function buildMetadata(
  title: string,
  description: string,
  path: string = ""
): Metadata {
  const baseUrl = "https://bayleeestates.com";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${baseUrl}${path}`,
      siteName: "Baylee Estates Community Guide",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `${baseUrl}${path}`,
    },
  };
}
