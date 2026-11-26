import { getTranslations } from "next-intl/server";
import { cn } from "@/utils/cn";

type LoadingRegionProps = {
  children: React.ReactNode;
  className?: string;
};

export async function LoadingRegion({
  children,
  className,
}: LoadingRegionProps) {
  const t = await getTranslations("Common");

  return (
    <div role="status" aria-busy="true" className={cn(className)}>
      <span className="sr-only">{t("loading")}</span>
      {children}
    </div>
  );
}
