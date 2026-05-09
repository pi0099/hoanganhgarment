import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "@/components/site/language-switcher";
import { dictionary } from "@/data/company-content";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

export function SiteHeader({ locale }: Props) {
  const t = dictionary[locale];
  const links = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/products`, label: t.nav.products },
    { href: `/${locale}/factory-equipment`, label: t.nav.factory },
    { href: `/${locale}/export-markets`, label: t.nav.markets },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-teal-300/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(235,250,255,0.98)_100%)] backdrop-blur">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-3">
          <Link href={`/${locale}`} className="flex items-center gap-3">
            <Image
              src="/random-company-logo.svg"
              alt="Partner logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-lg border border-teal-200 bg-white object-contain p-1 shadow-sm shadow-teal-100"
            />
            <div>
              <p className="text-lg font-bold leading-tight tracking-tight text-slate-900 sm:text-xl">
                {t.siteName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-teal-700 sm:text-xs">
                {t.brandSubtitle}
              </p>
            </div>
          </Link>
          <LanguageSwitcher locale={locale} />
        </div>
        <nav className="mt-3 flex gap-4 overflow-x-auto whitespace-nowrap pb-1 text-sm text-slate-700">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full border border-transparent px-3 py-1.5 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700">
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
