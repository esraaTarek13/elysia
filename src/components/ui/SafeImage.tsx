"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/utils/cn";

type SafeImageProps = Omit<ImageProps, "src" | "fill" | "width" | "height"> & {
  src?: string | null;
  alt: string;
  aspect?: string;
  className?: string;
  imageClassName?: string;
};

export function SafeImage({
  src,
  alt,
  aspect = "aspect-[4/5]",
  className,
  imageClassName,
  sizes,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-neutral-100",
        aspect,
        className,
      )}
    >
      {showPlaceholder ? (
        <Image
          src="/images/elysia-icon-gold.svg"
          alt=""
          aria-hidden="true"
          width={64}
          height={64}
          className="absolute top-1/2 left-1/2 size-1/4 max-w-16 -translate-x-1/2 -translate-y-1/2 opacity-60"
        />
      ) : (
        <Image
          {...rest}
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(min-width: 992px) 25vw, 50vw"}
          onError={() => setFailed(true)}
          className={cn("object-cover", imageClassName)}
        />
      )}
    </div>
  );
}
