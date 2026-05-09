import Link from "next/link";
import { Container } from "@/components/ui/container";
import { dictionary } from "@/data/company-content";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  pageLabel: string;
};

export function UnderConstructionPage({ locale, pageLabel }: Props) {
  const t = dictionary[locale];

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl rounded-2xl border border-teal-100 bg-gradient-to-b from-cyan-50 to-white p-8 text-center sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            {pageLabel}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {t.common.underConstructionTitle}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {t.common.underConstructionDescription}
          </p>
          <Link
            href={`/${locale}`}
            className="mt-8 inline-flex rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            {t.common.backToHome}
          </Link>
        </div>
      </Container>
    </section>
  );
}
