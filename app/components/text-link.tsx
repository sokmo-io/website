import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon } from "./icons";

/** A link on a line of its own that leads on to the next page. */
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-11 items-center font-[550] text-accent underline-offset-4 hover:underline"
    >
      {children} <Icon name="arrow" size={16} className="ml-1" />
    </Link>
  );
}
