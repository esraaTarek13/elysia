import { cn } from "@/utils/cn";

type StateMessageProps = {
  role: "alert" | "status";
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export function StateMessage({
  role,
  icon,
  title,
  description,
  action,
  className,
}: StateMessageProps) {
  return (
    <div role={role} className={cn("w-full flex justify-center", className)}>
      <div className="w-fit flex flex-col items-center justify-center gap-2.5 md:gap-4 rounded-md border border-line bg-surface px-4 py-4 md:py-8 sm:px-12 md:px-20 text-center">
        <span aria-hidden="true" className="text-accent-500">
          {icon}
        </span>
        <h2 className="text-xl md:text-2xl text-text">{title}</h2>
        {description ? (
          <p className="max-w-md text-text-secondary text-sm md:text-base">{description}</p>
        ) : null}
        {action}
      </div>
    </div>
  );
}
