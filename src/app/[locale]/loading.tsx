import Image from "next/image";
import { getTranslations } from "next-intl/server";

export default async function Loading() {
  const t = await getTranslations("Common");

  return (
    <div
      aria-busy="true"
      className="min-h-dvh flex items-center justify-center px-6"
    >
      <div className="w-fit flex flex-col gap-8">
        <span role="status" className="sr-only">
          {t("loading")}
        </span>

        <Image
          src="/images/elysia-logo.webp"
          alt=""
          width={200}
          height={80}
          priority
          aria-hidden="true"
          className="h-auto w-40 sm:w-52 animate-pulse"
        />

        <div
          aria-hidden="true"
          className="h-px w-full overflow-hidden bg-neutral-300"
        >
          <div className="h-full w-full origin-left animate-loading-grow bg-accent-500" />
        </div>
      </div>
    </div>
  );
}
