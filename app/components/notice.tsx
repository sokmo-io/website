import type { ReactNode } from "react";
import { Icon } from "./icons";

/** Something to know before one goes on. A warning has the colour of a warning. */
export function Notice({
  label,
  warning,
  className = "",
  children,
}: {
  label: string;
  warning?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label={label}
      className={`flex items-start gap-3 rounded-xl border border-line bg-panel px-4.5 py-4 text-fg-muted ${className}`}
    >
      <Icon
        name={warning ? "warning" : "info"}
        className={`mt-0.5 ${warning ? "text-(--warn)" : "text-accent"}`}
      />
      <p className="text-[15px]/[1.58] text-pretty max-sm:text-[16px] [&>strong]:font-semibold [&>strong]:text-fg">
        {children}
      </p>
    </aside>
  );
}
