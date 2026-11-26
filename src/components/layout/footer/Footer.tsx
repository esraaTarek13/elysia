import { getTranslations } from "next-intl/server";
import Image from "next/image";
import NavLinks from "../NavLinks";
import ServicesLinks from "./ServicesLinks";
import SocialLinks from "./SocialLinks";
import ContactLinks from "./ContactLinks";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-on-dark">
      <div className="container">
        <div className="flex flex-col xl:flex-row gap-10 py-10 lg:py-15">
          <div>
            <Image
              src="/images/elysia-logo-gold.webp"
              alt="Elysia"
              width={200}
              height={80}
              className="h-auto w-35 sm:w-44 lg:w-50"
            />
            <span
              aria-hidden="true"
              className="mt-1 block h-px w-20 bg-accent-500"
            />
            <p className="max-w-md mt-5 text-sm md:text-base leading-relaxed text-on-dark-muted">
              {t("description")}
            </p>
          </div>

          <div className="flex-1 flex flex-col md:flex-row justify-between gap-8 md:gap-4">
            <nav aria-labelledby="footer-quick-links" className="space-y-3">
              <h2
                id="footer-quick-links"
                className="text-lg md:text-xl text-on-dark"
              >
                {t("quickLinks")}
              </h2>
              <NavLinks className="flex-col gap-0.5" />
            </nav>

            <nav aria-labelledby="footer-services" className="space-y-3">
              <h2
                id="footer-services"
                className="text-lg md:text-xl text-on-dark"
              >
                {t("services")}
              </h2>
              <ServicesLinks />
            </nav>

            <div
              role="group"
              aria-labelledby="footer-contact"
              className="space-y-3"
            >
              <h2
                id="footer-contact"
                className="text-lg md:text-xl text-on-dark"
              >
                {t("contact")}
              </h2>
              <ContactLinks />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row gap-4 md:justify-between items-center border-t border-line-dark py-6">
          <p className="text-xs sm:text-sm text-on-dark-muted">
            {t("copyright", { year })}
          </p>

          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
