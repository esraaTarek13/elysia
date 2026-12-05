"use client";
import { useTranslations } from "next-intl";
import { LuSearch } from "react-icons/lu";

export default function ProductSearch() {
  const t = useTranslations("store.toolbar");

  return (
    <label className="min-w-0 flex flex-1 items-center gap-3">
      <LuSearch
        aria-hidden="true"
        className="size-4 shrink-0 text-accent-600"
      />
      <span className="sr-only">{t("searchLabel")}</span>
      <input
        type="text"
        placeholder={t("searchPlaceholder")}
        className="w-full min-w-0 text-sm py-4"
      />
    </label>
  );
}
