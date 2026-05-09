import type { Metadata } from "next";
import { dictionary } from "@/data/company-content";
import type { Locale } from "@/lib/i18n";

export function createUnderConstructionMetadata(
  locale: Locale,
  pageLabel: string,
): Metadata {
  const t = dictionary[locale];
  return {
    title: `${pageLabel} | ${t.common.underConstructionTitle} | ${t.siteName}`,
    description: t.common.underConstructionDescription,
  };
}
