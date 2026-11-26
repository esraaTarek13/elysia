"use client";

import { useTranslations } from "next-intl";
import { PiWarningCircleLight } from "react-icons/pi";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/ui/Hero";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const t = useTranslations("Error");

  return (
    <>
      <Hero size="xs" />

      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center">
        <PiWarningCircleLight
          aria-hidden="true"
          className="size-15 md:size-20 text-primary-300"
        />

        <span aria-hidden="true" className="my-8 h-0.5 w-16 bg-accent-500" />

        <h1
          role="alert"
          className="font-heading text-3xl sm:text-4xl font-semibold text-primary-900 "
        >
          {t("title")}
        </h1>

        <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-neutral-700">
          {t("description")}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary-900 px-6 text-xs sm:text-sm font-medium text-neutral-100 transition-colors duration-(--dur-s) hover:bg-primary-700 focus-visible:shadow-[0_0_0_3px_var(--color-accent-400)]"
          >
            {t("retry")}
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-neutral-400 px-6 text-xs sm:text-sm font-medium text-primary-900 transition-colors duration-(--dur-s) hover:bg-neutral-200 focus-visible:shadow-[0_0_0_3px_var(--color-accent-400)]"
          >
            {t("home")}
          </Link>
        </div>

        {error.digest && (
          <p className="mt-8 text-xs sm:text-sm text-neutral-600">
            {t("reference")}: <bdi dir="ltr">{error.digest}</bdi>
          </p>
        )}
      </div>
    </>
  );
}
