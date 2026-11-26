"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { cn } from "@/utils/cn";

type RetryButtonProps = {
  label: string;
};

export function RetryButton({ label }: RetryButtonProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      aria-busy={pending}
      onClick={() => startTransition(() => router.refresh())}
      className={cn(
        "rounded-sm bg-btn-primary px-6 py-3 text-btn-primary-text",
        "transition-colors duration-(--dur-s) ease-brand hover:bg-btn-primary-hover",
        "focus-visible:shadow-[0_0_0_3px_var(--accent-400)]",
        "disabled:opacity-60",
      )}
    >
      {label}
    </button>
  );
}