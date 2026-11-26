"use client";

import { SERVICES, getServicePath } from "@/constants/services";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/utils/cn";

export default function ServicesLinks() {
  const pathname = usePathname();

  return (
    <ul className="space-y-0.5">
      {SERVICES.map(({ slug, name }) => {
        const isActive = pathname === getServicePath(slug);

        return (
          <li
            key={slug}
            className={cn(
              "text-sm md:text-base transition-colors duration-(--dur-s) hover:text-accent-400",
              isActive ? "text-accent-400" : "text-on-dark-secondary",
            )}
          >
            <Link
              href={slug}
              aria-current={isActive ? "page" : undefined}
              className="group relative inline-block min-w-fit rounded-sm py-1 focus-visible:shadow-[0_0_0_3px_var(--accent-400)]"
            >
              {/* TODO: remove lang="en" once names come translated from Strapi */}
              <span lang="en">{name}</span>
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
