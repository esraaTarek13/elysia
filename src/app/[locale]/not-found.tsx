import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/ui/Hero";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <>
      <Hero size="xs" />

      <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center">
        <p
          aria-hidden="true"
          className="font-heading text-8xl sm:text-9xl font-semibold leading-none text-primary-300 "
        >
          404
        </p>

        <span aria-hidden="true" className="my-8 h-0.5 w-16 bg-accent-500" />

        <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-primary-900 ">
          {t("title")}
        </h1>

        <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-neutral-700">
          {t("description")}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary-900 px-6 text-xs sm:text-sm font-medium text-neutral-100 transition-colors duration-(--dur-s) hover:bg-primary-700 focus-visible:shadow-[0_0_0_3px_var(--color-accent-400)]"
          >
            {t("home")}
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-neutral-400 px-6 text-xs sm:text-sm font-medium text-primary-900 transition-colors duration-(--dur-s) hover:bg-neutral-200 focus-visible:shadow-[0_0_0_3px_var(--color-accent-400)]"
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </>
  );
}
