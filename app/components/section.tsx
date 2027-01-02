import type { ReactNode } from "react";
import { repo } from "~/seo";
import { Button } from "./button";
import { Github, Icon } from "./icons";

/** The heading of a part of the front page: what it says, then a second, quieter sentence. */
export function SectionTitle({ children, then }: { children: ReactNode; then: string }) {
  return (
    <h2 className="mb-6 max-w-[24ch] text-[clamp(28px,3.4vw,40px)] leading-[1.15] font-[640] tracking-[-0.03em] text-balance sm:mb-[clamp(32px,4vw,56px)]">
      {children} <span className="block text-fg-subtle">{then}</span>
    </h2>
  );
}

/** The text under a heading. */
export function Lead({
  children,
  quiet,
  className = "",
}: {
  children: ReactNode;
  quiet?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`text-base leading-[1.58] text-pretty md:text-lg md:leading-[1.58] ${quiet ? "text-fg-subtle" : "text-fg-muted"} ${className}`}
    >
      {children}
    </p>
  );
}

/** Words beside a picture on a wide screen, and above it on a narrow one. */
export function Split({
  id,
  text,
  picture,
  flip,
}: {
  id: string;
  text: ReactNode;
  picture: ReactNode;
  flip?: boolean;
}) {
  return (
    <section
      id={id}
      className={`wrap grid max-w-165 gap-x-[9%] gap-y-9.5 py-14 *:min-w-0 md:py-[clamp(72px,7vw,104px)] lg:max-w-none ${
        flip
          ? "items-center lg:grid-cols-[54fr_40fr]"
          : "items-start border-t border-line lg:grid-cols-[40fr_54fr]"
      }`}
    >
      <div className={flip ? "lg:order-2" : undefined}>{text}</div>
      {picture}
    </section>
  );
}

/** A state such as "Ready", with its dot. */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/14 px-2.5 py-0.75 text-[13px] font-[550] text-accent">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" /> {children}
    </span>
  );
}

/** The two ways to begin, at the top and at the end of the front page. */
export function StartButtons({ arrow, className = "" }: { arrow?: boolean; className?: string }) {
  return (
    <div
      className={`mx-auto flex flex-wrap justify-center gap-2.25 max-[26.25rem]:flex-col sm:gap-3.5 ${className}`}
    >
      <Button primary to="/get-started">
        Get started
        {arrow && <Icon name="arrow" size={17} />}
      </Button>
      <Button to={repo}>
        <Github />
        View on GitHub
      </Button>
    </div>
  );
}
