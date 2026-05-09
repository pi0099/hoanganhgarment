"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
};

function swapLocale(pathname: string, locale: Locale) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${locale}`;
  parts[0] = locale;
  return `/${parts.join("/")}`;
}

export function LanguageSwitcher({ locale }: Props) {
  const pathname = usePathname() ?? `/${locale}`;

  return (
    <div className="inline-flex rounded-full border border-slate-200 p-1 text-xs font-semibold">
      <Link
        href={swapLocale(pathname, "vi")}
        className={`rounded-full px-3 py-1 ${locale === "vi" ? "bg-teal-600 text-white" : "text-slate-600"}`}
      >
        VI
      </Link>
      <Link
        href={swapLocale(pathname, "en")}
        className={`rounded-full px-3 py-1 ${locale === "en" ? "bg-teal-600 text-white" : "text-slate-600"}`}
      >
        EN
      </Link>
    </div>
  );
}
