import { cn } from "@/utils/cn";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { IconType } from "react-icons";
import { CgSpinner } from "react-icons/cg";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./styles";

interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  children: ReactNode;
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  icon?: IconType | undefined;
  iconPosition?: "start" | "end" | undefined;
  flipIconOnRtl?: boolean | undefined;
  loading?: boolean | undefined;
  loadingLabel?: string | undefined;
  fullWidth?: boolean | undefined;
}

export default function Button({
  children,
  variant,
  size,
  icon: Icon,
  iconPosition = "end",
  flipIconOnRtl = false,
  loading = false,
  loadingLabel,
  fullWidth,
  type = "button",
  disabled,
  className,
  ...rest
}: ButtonProps) {
  const icon = Icon ? (
    <Icon
      aria-hidden="true"
      className={cn("size-5 shrink-0", flipIconOnRtl && "rtl:-scale-x-100")}
    />
  ) : null;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({
        variant,
        size,
        fullWidth,
        className: cn("disabled:opacity-50", className),
      })}
      {...rest}
    >
      {loading ? (
        <CgSpinner
          aria-hidden="true"
          className="size-5 shrink-0 animate-spin motion-reduce:animate-none"
        />
      ) : (
        iconPosition === "start" && icon
      )}
      {children}
      {!loading && iconPosition === "end" && icon}
      {loading && loadingLabel && (
        <span className="sr-only">{loadingLabel}</span>
      )}
    </button>
  );
}
