import { Icon } from "./icons";

export function Transcript() {
  return (
    <div className="overflow-clip rounded-2xl border border-line-strong bg-panel shadow-(--shadow)">
      <div className="flex items-center gap-2 border-b border-line p-4 font-[550] md:gap-3 md:px-6 md:py-4.5">
        <Icon name="terminal" className="text-fg-subtle" />
        Codex <span className="text-fg-subtle">/</span> MCP{" "}
        <small className="ml-auto text-[14px] font-[450] text-fg-subtle">Example</small>
      </div>
      <div className="grid gap-5.5 px-4 pt-7.5 pb-2 font-mono text-[14px] leading-[1.75] *:flex *:gap-3 md:px-6 md:pt-9 md:pb-3.5 md:text-[15px] lg:pb-9">
        <p>
          <span className="w-4.25 flex-none text-[22px] leading-none text-accent">›</span> Roll back shop-api
          to the last good release.
        </p>
        <p className="text-fg-subtle">
          <Icon name="rollback" size={17} className="mt-1 text-accent" />
          sokmo.rollback_site
        </p>
        <p>
          <Icon name="check" size={17} className="mt-1 text-accent" />I rolled back shop-api.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-line p-4 md:gap-2.5 md:px-6 md:py-5">
        <Icon name="diary" className="text-accent" />
        Diary
        <span className="ml-auto text-fg-muted max-md:w-full">Codex rolled back shop-api.</span>
      </div>
    </div>
  );
}
