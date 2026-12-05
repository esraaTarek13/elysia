import { getTranslations } from "next-intl/server";
import { PiAirplaneTilt, PiShieldCheck, PiTruck } from "react-icons/pi";

const ITEMS = [
  { key: "iata", icon: PiAirplaneTilt },
  { key: "sealed", icon: PiShieldCheck },
  { key: "delivery", icon: PiTruck },
] as const;

export async function StoreHeroContent() {
  const t = await getTranslations("store.hero");

  return (
    <div className="flex flex-col justify-center items-center gap-4">
      <p className="rounded-full border border-accent-400/40 bg-primary-900/60 px-4 py-1 text-center text-xs md:text-sm uppercase tracking-widest text-accent-300 backdrop-blur-sm">
        {t("badge")}
      </p>
      <h1 className="lg:max-w-3xl text-center text-3xl md:text-4xl lg:text-5xl text-on-dark rtl:leading-snug">
        {t("title")}
      </h1>
      <p className="lg:max-w-4xl mt-2 text-sm md:text-base text-on-dark-secondary text-center">
        {t("description")}
      </p>

      <ul className="flex flex-wrap gap-3 items-center justify-center mt-4 min-w-fit">
        {ITEMS.map((item) => (
          <li
            key={item.key}
            className="min-w-fit flex gap-2 items-center bg-primary-900/60 backdrop-blur-sm border border-accent-400/40 rounded-full px-4 py-1"
          >
            <item.icon
              aria-hidden="true"
              className="size-4 sm:size-5 shrink-0 text-accent-500"
            />
            <span className="text-xs md:text-sm text-on-dark font-medium">
              {t(`features.${item.key}`)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
