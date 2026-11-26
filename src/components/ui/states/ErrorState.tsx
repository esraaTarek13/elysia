import { getTranslations } from "next-intl/server";
import { RetryButton } from "./RetryButton";
import { StateMessage } from "./StateMessage";
import { LuCircleAlert } from "react-icons/lu";

type ErrorStateProps = {
  title?: string;
  description?: string;
  showRetry?: boolean;
  className?: string;
};

export async function ErrorState({
  title,
  description,
  showRetry = true,
  className,
}: ErrorStateProps) {
  const t = await getTranslations("Common");

  return (
    <StateMessage
      role="alert"
      className={className}
      title={title ?? t("error.title")}
      description={description ?? t("error.description")}
      action={showRetry ? <RetryButton label={t("retry")} /> : null}
      icon={
        <LuCircleAlert
          className="size-8 sm:size-10"
          strokeWidth={1.25}
        />
      }
    />
  );
}
