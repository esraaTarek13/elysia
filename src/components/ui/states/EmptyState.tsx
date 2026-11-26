import { getTranslations } from "next-intl/server";
import { StateMessage } from "./StateMessage";
import { LuPackageOpen } from "react-icons/lu";

type EmptyStateProps = {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export async function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const t = await getTranslations("Common");

  return (
    <StateMessage
      role="status"
      className={className}
      title={title ?? t("empty.title")}
      description={description ?? t("empty.description")}
      action={action}
      icon={
        <LuPackageOpen
          className="size-8 sm:size-10"
          strokeWidth={1.25}
        />
      }
    />
  );
}
