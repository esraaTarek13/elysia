import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-light";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-center font-medium select-none transition-colors duration-(--dur-m) focus-visible:shadow-[0_0_0_3px_var(--accent-500)]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-400 text-on-accent hover:bg-accent-300 active:bg-accent-600 active:text-on-dark",
  secondary:
    "bg-primary-900 text-on-dark hover:bg-primary-800 active:bg-primary-950",
  outline:
    "border border-primary-900 text-primary-900 hover:bg-primary-900 hover:text-on-dark",
  "outline-light":
    "border border-accent-400 text-on-dark hover:bg-accent-400 hover:text-on-accent",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 py-1.5 text-sm",
  md: "min-h-11 px-6 py-2 text-base",
  lg: "px-5 md:px-8 py-2 md:py-2.5 text-sm md:text-base",
};

type ButtonClassesOptions = {
  variant?: ButtonVariant | undefined;
  size?: ButtonSize | undefined;
  fullWidth?: boolean | undefined;
  className?: string | undefined;
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonClassesOptions) {
  return cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}
