"use client";

import { PAGE_ROUTES } from "@/constants/routes";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/utils/cn";
import { useTranslations } from "next-intl";

const SIZES = {
  md: { item: "text-sm md:text-base", link: "py-1" },
  lg: { item: "text-sm md:text-base", link: "my-2 py-0.5" },
} as const;

interface NavLinksProps {
  className?: string;
  size?: keyof typeof SIZES;
  /** Called when a link is clicked, e.g. to close the mobile menu. */
  onNavigate?: () => void;
}

export default function NavLinks({
  className,
  size = "md",
  onNavigate,
}: NavLinksProps) {
  const tNav = useTranslations("Navigation");
  const pathname = usePathname();

  return (
    <ul className={cn("flex", className)}>
      {PAGE_ROUTES.map(({ key, href }) => {
        const isExact = pathname === href;
        const isActive =
          isExact || (href !== "/" && pathname.startsWith(`${href}/`));

        return (
          <li
            key={key}
            className={cn(
              "transition-colors duration-(--dur-s) hover:text-accent-400",
              SIZES[size].item,
              isActive ? "text-accent-400" : "text-on-dark-secondary",
            )}
          >
            <Link
              href={href}
              onClick={() => onNavigate?.()}
              aria-current={isExact ? "page" : undefined}
              className={cn(
                "group relative inline-block min-w-fit rounded-sm focus-visible:shadow-[0_0_0_3px_var(--accent-400)]",
                SIZES[size].link,
              )}
            >
              {tNav(key)}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-accent-500 origin-left rtl:origin-right transition-transform duration-(--dur-s) group-hover:scale-x-100 group-focus-visible:scale-x-100",
                  isActive ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
