import { cn } from "@/utils/cn";
import Image from "next/image";

const SIZES = {
  xs: "min-h-20",
  sm: "min-h-72 md:min-h-80",
  md: "min-h-96 md:min-h-112",
  lg: "min-h-[90svh]",
} as const;

const OVERLAYS = {
  directional:
    "bg-primary-950/75 md:bg-transparent md:bg-linear-to-r md:from-primary-950/95 md:from-20% md:via-primary-950/65 md:via-45% md:to-transparent md:to-80% rtl:-scale-x-100",
  uniform: "bg-primary-950/60",
} as const;

interface HeroProps {
  children?: React.ReactNode;
  size?: keyof typeof SIZES | undefined;
  overlay?: keyof typeof OVERLAYS | undefined;
  /** Background image. Decorative, so it has no alt text. */
  image?: string | undefined;
  className?: string | undefined;
}

export default function Hero({
  children,
  size = "md",
  overlay = "uniform",
  image = "/images/hero.webp",
  className,
}: HeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex items-center bg-dark pt-15 text-on-dark lg:pt-28",
        SIZES[size],
        className,
      )}
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className={cn("absolute inset-0 -z-10", OVERLAYS[overlay])}
      />
      {children && <div className="container relative py-10">{children}</div>}
    </section>
  );
}
