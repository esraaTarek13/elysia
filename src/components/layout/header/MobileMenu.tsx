"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/utils/cn";
import * as Dialog from "@radix-ui/react-dialog";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import { PiListLight, PiXLight } from "react-icons/pi";
import NavLinks from "../NavLinks";
import { LANGUAGE_NAMES } from "./LanguageSwitcher";

export default function MobileMenu() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={t("openMenu")}
          className="inline-flex size-12 items-center justify-center rounded-sm text-on-dark transition-colors duration-(--dur-s) hover:text-accent-400 focus-visible:shadow-[0_0_0_3px_var(--accent-400)] xl:hidden"
        >
          <PiListLight aria-hidden="true" className="size-7" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-primary-950/70 data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in xl:hidden" />

        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 inset-e-0 z-50 flex w-[85%] max-w-sm flex-col gap-4 md:gap-8 overflow-y-auto border-s border-line-dark bg-dark p-6 text-on-dark data-[state=closed]:animate-panel-out data-[state=open]:animate-panel-in xl:hidden"
        >
          <Dialog.Title className="sr-only">{t("menu")}</Dialog.Title>

          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={close}
              className="block rounded-sm focus-visible:shadow-[0_0_0_3px_var(--accent-400)]"
            >
              <Image
                src="/images/elysia-logo-gold.webp"
                alt="Elysia"
                width={188}
                height={80}
                className="h-auto w-27 md:w-35"
              />
            </Link>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={t("closeMenu")}
                className="inline-flex size-11 items-center justify-center rounded-sm text-on-dark-secondary transition-colors duration-(--dur-s) hover:text-accent-400 focus-visible:shadow-[0_0_0_3px_var(--accent-400)]"
              >
                <PiXLight aria-hidden="true" className="size-5 md:size-6.5" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label={t("mainNavigation")}>
            <NavLinks size="lg" className="flex-col" onNavigate={close} />
          </nav>

          <ul
            aria-label={t("language")}
            className="mt-auto flex flex-wrap gap-x-6 border-t border-line-dark pt-6"
          >
            {routing.locales.map((code) => {
              const isCurrent = code === locale;

              return (
                <li key={code}>
                  <Link
                    href={pathname}
                    locale={code}
                    lang={code}
                    hrefLang={code}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={close}
                    className={cn(
                      "inline-flex min-h-11 items-center text-sm md:text-base underline-offset-4 transition-colors duration-(--dur-s) hover:text-accent-400 focus-visible:text-accent-400 focus-visible:underline",
                      isCurrent
                        ? "text-accent-400 underline"
                        : "text-on-dark-secondary",
                    )}
                  >
                    {LANGUAGE_NAMES[code]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
