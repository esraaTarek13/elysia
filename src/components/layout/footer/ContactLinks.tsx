import { CONTACT } from "@/constants/contact";

export default function ContactLinks() {
  return (
    <ul className="space-y-0.5">
      {CONTACT.map(({ id, href, label, icon: Icon }) => (
        <li
          key={id}
          className="flex items-center gap-2 text-sm md:text-base text-on-dark-secondary"
        >
          <Icon
            aria-hidden="true"
            className="size-4 shrink-0 text-accent-500"
          />
          {href ? (
            <a
              href={href}
              className="group relative inline-block min-w-fit rounded-sm py-1 transition-colors duration-(--dur-s) hover:text-accent-400 focus-visible:shadow-[0_0_0_3px_var(--accent-400)]"
            >
              <span dir="ltr" className="inline-block">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-accent-500 origin-left rtl:origin-right scale-x-0 transition-transform duration-(--dur-s) group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>
          ) : (
            <p className="py-1">{label}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
