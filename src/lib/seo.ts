import type { Metadata } from "next";

export const SITE_URL = "https://gaelguzman.dev";
export const SITE_NAME = "Gael Guzman";

export const PRELAUNCH_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: false,
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

export function absoluteSiteUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataInput): Metadata {
  const url = absoluteSiteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: PRELAUNCH_ROBOTS,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type,
    },
  };
}
