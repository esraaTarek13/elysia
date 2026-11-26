import { Link } from "@/i18n/navigation";
import { cn } from "@/utils/cn";
import type { ComponentProps, ReactNode } from "react";
import type { IconType } from "react-icons";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./styles";

interface ButtonLinkProps extends Omit<
  ComponentProps<typeof Link>,
  "children"
> {
  children: ReactNode;
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  icon?: IconType | undefined;
  iconPosition?: "start" | "end" | undefined;
  flipIconOnRtl?: boolean | undefined;
  fullWidth?: boolean | undefined;
}

export default function ButtonLink({
  children,
  variant,
  size,
  icon: Icon,
  iconPosition = "end",
  flipIconOnRtl = false,
  fullWidth,
  className,
  ...rest
}: ButtonLinkProps) {
  const shift =
    iconPosition === "end"
      ? "group-hover:translate-x-1 group-focus-visible:translate-x-1 rtl:group-hover:-translate-x-1 rtl:group-focus-visible:-translate-x-1"
      : "group-hover:-translate-x-1 group-focus-visible:-translate-x-1 rtl:group-hover:translate-x-1 rtl:group-focus-visible:translate-x-1";

  const icon = Icon ? (
    <Icon
      aria-hidden="true"
      className={cn(
        "size-4 shrink-0 transition-transform duration-(--dur-s) ease-brand",
        shift,
        flipIconOnRtl && "rtl:-scale-x-100",
      )}
    />
  ) : null;

  return (
    <Link
      className={buttonClasses({
        variant,
        size,
        fullWidth,
        className: cn("group", className),
      })}
      {...rest}
    >
      {iconPosition === "start" && icon}
      {children}
      {iconPosition === "end" && icon}
    </Link>
  );
}
