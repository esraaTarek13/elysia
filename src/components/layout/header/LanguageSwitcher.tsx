"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useLocale, useTranslations } from "next-intl";
import { PiCaretDownBold, PiCheckBold, PiGlobeLight } from "react-icons/pi";

// Each language is written in its own language, so it is never translated.
export const LANGUAGE_NAMES: Record<(typeof routing.locales)[number], string> =
  {
    ar: "العربية",
    en: "English",
    ru: "Русский",
    fr: "Français",
    es: "Español",
  };

export default function LanguageSwitcher() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <DropdownMenu.Root dir={locale === "ar" ? "rtl" : "ltr"}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="group min-h-10 inline-flex items-center gap-2 rounded-md border border-line-dark px-3 text-xs sm:text-sm text-on-dark-secondary transition-colors duration-(--dur-s) hover:border-accent-400 hover:text-accent-300"
        >
          <PiGlobeLight aria-hidden="true" className="size-5 shrink-0" />
          <span className="sr-only">{t("language")}: </span>
          <span lang={locale}>{LANGUAGE_NAMES[locale]}</span>
          <PiCaretDownBold
            aria-hidden="true"
            className="size-3 shrink-0 transition-transform duration-(--dur-s) group-data-[state=open]:rotate-180"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="center"
          sideOffset={8}
          className="z-50 min-w-30 rounded-md border border-line-dark bg-dark-elevated p-1 shadow-medium data-[state=open]:animate-overlay-in"
        >
          <DropdownMenu.RadioGroup value={locale}>
            {routing.locales.map((code) => (
              <DropdownMenu.RadioItem key={code} value={code} asChild>
                <Link
                  href={pathname}
                  locale={code}
                  lang={code}
                  hrefLang={code}
                  className="min-h-10 flex items-center justify-between gap-3 rounded-sm px-3 py-2 text-xs sm:text-sm text-on-dark-secondary transition-colors duration-(--dur-s) data-highlighted:bg-primary-700 data-highlighted:text-on-dark"
                >
                  {LANGUAGE_NAMES[code]}
                  <DropdownMenu.ItemIndicator>
                    <PiCheckBold
                      aria-hidden="true"
                      className="size-3.5 text-accent-300"
                    />
                  </DropdownMenu.ItemIndicator>
                </Link>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
