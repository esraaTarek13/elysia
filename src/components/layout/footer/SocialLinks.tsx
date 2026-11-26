import { SOCIAL_LINKS } from "@/constants/social";
import { getTranslations } from "next-intl/server";

export default async function SocialLinks() {
  const t = await getTranslations("Footer");

  return (
    <nav aria-label={t("social")}>
      <ul className="flex items-center gap-2">
        {SOCIAL_LINKS.map(({ id, href, label, icon: Icon }) => (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (${t("opensInNewTab")})`}
              className="inline-flex size-8 items-center justify-center rounded-full border border-line-dark text-on-dark-secondary transition-colors duration-(--dur-s) hover:border-accent-400 hover:text-accent-300 focus-visible:shadow-[0_0_0_3px_var(--accent-400)] sm:size-10"
            >
              <Icon aria-hidden="true" className="size-3.5 sm:size-4" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
