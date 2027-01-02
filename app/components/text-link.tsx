import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon } from "./icons";

const look =
  "group inline-flex min-h-11 items-center font-[550] text-accent underline-offset-4 hover:underline";

/** A link on a line of its own that leads on to the next page, or to a page elsewhere. */
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  const content = (
    <>
      {children}{" "}
      <Icon
        name="arrow"
        size={16}
        className="ml-1 transition-transform duration-200 ease-(--ease) motion-safe:group-hover:translate-x-0.75"
      />
    </>
  );
  return to.startsWith("/") ? (
    <Link to={to} className={look}>
      {content}
    </Link>
  ) : (
    <a href={to} className={look}>
      {content}
    </a>
  );
}
