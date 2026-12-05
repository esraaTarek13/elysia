"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useLocale, useTranslations } from "next-intl";
import { PiCaretDownBold, PiCheckBold } from "react-icons/pi";

const OPTIONS = ["all", "coffins", "urns"] as const;

export default function CategoryFilter() {
  const t = useTranslations("store.toolbar");
  const dir = useLocale() === "ar" ? "rtl" : "ltr";

  return (
    <DropdownMenu.Root dir={dir}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="group min-w-11 shrink-0 flex items-center justify-center gap-2 px-3 sm:px-4 text-sm text-text"
        >
          {t("filters")}
          <PiCaretDownBold
            aria-hidden="true"
            className="size-3 shrink-0 text-accent-600 transition-transform duration-(--dur-s) group-data-[state=open]:rotate-180"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="center"
          sideOffset={10}
          className="z-50 min-w-35 rounded-md border border-line-medium bg-surface p-1 shadow-medium data-[state=open]:animate-overlay-in"
        >
          <DropdownMenu.Label className="px-3 py-2 text-xs uppercase tracking-widest text-text-secondary">
            {t("category")}
          </DropdownMenu.Label>

          <DropdownMenu.RadioGroup value="all">
            {OPTIONS.map((option) => (
              <DropdownMenu.RadioItem
                key={option}
                value={option}
                className="min-h-8 flex items-center justify-between gap-4 cursor-pointer select-none rounded-sm px-3 text-sm text-text transition-colors duration-(--dur-s) data-highlighted:bg-neutral-100/60 data-[state=checked]:font-medium focus-visible:shadow-[inset_0_0_0_2px_var(--accent-500)]"
              >
                {t(`options.${option}`)}
                <DropdownMenu.ItemIndicator>
                  <PiCheckBold
                    aria-hidden="true"
                    className="size-3.5 text-accent-600"
                  />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
