import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UnderConstructionPage } from "@/components/site/under-construction-page";
import { dictionary } from "@/data/company-content";
import { isLocale, type Locale } from "@/lib/i18n";
import { createUnderConstructionMetadata } from "@/lib/under-construction-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createUnderConstructionMetadata(locale, dictionary[locale].nav.factory);
}

export default async function FactoryEquipmentPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <UnderConstructionPage
      locale={locale as Locale}
      pageLabel={dictionary[locale].nav.factory}
    />
  );
}
