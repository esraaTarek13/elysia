import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import NavLinks from "../NavLinks";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

export default async function Header() {
  const t = await getTranslations("Header");

  return (
    <header className="absolute w-full z-50">
      <div className="container w-full py-5">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="block shrink-0 rounded-sm focus-visible:shadow-[0_0_0_3px_var(--accent-400)]"
          >
            <Image
              src="/images/elysia-logo-gold.webp"
              alt="Elysia"
              width={160}
              height={80}
              className="h-auto w-30 md:w-35 lg:w-40"
            />
          </Link>

          <div className="hidden items-center gap-12 xl:flex 2xl:gap-15">
            <nav aria-label={t("mainNavigation")}>
              <NavLinks className="items-center gap-6 2xl:gap-8" />
            </nav>
            <LanguageSwitcher />
          </div>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
