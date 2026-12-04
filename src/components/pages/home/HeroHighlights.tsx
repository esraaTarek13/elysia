import { getTranslations } from "next-intl/server";
import { PiGlobe, PiScales, PiUsers } from "react-icons/pi";

const ITEMS = [
  { key: "global", icon: PiGlobe },
  { key: "legal", icon: PiScales },
  { key: "team", icon: PiUsers },
] as const;

export default async function HeroHighlights() {
  const t = await getTranslations("home.highlights");

  return (
    <div className="container relative z-10 -mt-28 lg:-mt-14">
      <ul className="grid grid-cols-1 lg:grid-cols-3 bg-primary-900/90 rounded-xl border border-accent-400/30 shadow-medium backdrop-blur-sm px-5 lg:px-1 lg:py-6">
        {ITEMS.map(({ key, icon: Icon }) => (
          <li
            key={key}
            className="flex items-center gap-4 lg:justify-center py-4 lg:py-0 lg:px-1 not-first:border-t not-first:border-accent-400/20 lg:not-first:border-t-0 lg:not-first:border-s"
          >
            <Icon
              aria-hidden="true"
              className="size-6 lg:size-8 shrink-0 text-accent-400"
            />
            <div>
              <p className="text-sm sm:text-base lg:text-lg font-medium leading-none text-on-dark">
                {t(`${key}.title`)}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-on-dark/80">
                {t(`${key}.description`)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}