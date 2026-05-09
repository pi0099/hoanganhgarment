import Link from "next/link";
import { Container } from "@/components/ui/container";
import { dictionary } from "@/data/company-content";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

export function SiteFooter({ locale }: Props) {
  const t = dictionary[locale];

  return (
    <footer className="mt-16 border-t border-teal-700/40 bg-[linear-gradient(120deg,#07364a_0%,#0b5f78_55%,#0e7490_100%)] py-10">
      <Container className="grid gap-6 text-sm text-cyan-50 md:grid-cols-2">
        <div>
          <p className="text-lg font-semibold text-white">{t.siteName}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-cyan-100">
            {t.brandSubtitle}
          </p>
          <p className="mt-3 text-cyan-100/90">{t.footer.text}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:max-w-md sm:justify-self-end">
          <Link href={`/${locale}/about`} className="hover:text-white">
            {t.nav.about}
          </Link>
          <Link href={`/${locale}/products`} className="hover:text-white">
            {t.nav.products}
          </Link>
          <Link href={`/${locale}/factory-equipment`} className="hover:text-white">
            {t.nav.factory}
          </Link>
          <Link href={`/${locale}/export-markets`} className="hover:text-white">
            {t.nav.markets}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
