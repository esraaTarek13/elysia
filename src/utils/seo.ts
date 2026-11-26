import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { SITE_NAME } from "@/constants/site";
import { env } from "@/utils/env";

type Locale = (typeof routing.locales)[number];

const OG_LOCALES: Record<Locale, string> = {
  ar: "ar_AR",
  en: "en_US",
  ru: "ru_RU",
  fr: "fr_FR",
  es: "es_ES",
};

function buildUrl(locale: Locale, pathname: string) {
  const path = pathname === "/" ? "" : pathname;
  return `${env.siteUrl}/${locale}${path}`;
}

function buildAlternates(locale: Locale, pathname: string) {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, buildUrl(l, pathname)]),
  );

  return {
    canonical: buildUrl(locale, pathname),
    languages: {
      ...languages,
      "x-default": buildUrl(routing.defaultLocale, pathname),
    },
  };
}

type CreateMetadataInput = {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/store". */
  pathname?: string;
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
};

export function createMetadata({
  locale,
  pathname = "/",
  title,
  description,
  image,
  noIndex = false,
}: CreateMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: buildAlternates(locale, pathname),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: buildUrl(locale, pathname),
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALES[l]),
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
