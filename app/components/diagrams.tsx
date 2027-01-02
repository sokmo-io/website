import { Icon, type IconName } from "./icons";

const parts = [
  ["panel", "Panel"],
  ["grid", "Your apps"],
  ["database", "Database"],
] as const;

/** A server with the parts that run on it. */
function ServerBox({
  label,
  runs,
  className = "",
}: {
  label: string;
  runs: readonly (typeof parts)[number][];
  className?: string;
}) {
  return (
    <ul
      aria-label={label}
      className={`grid gap-2 rounded-[14px] border border-line-strong bg-panel p-3.5 ${className}`}
    >
      {runs.map(([icon, name]) => (
        <li
          key={name}
          className="flex items-center gap-2.5 rounded-[10px] border border-line bg-raised px-3.5 py-3 text-[15px] font-[560]"
        >
          <Icon name={icon} size={20} className="flex-none text-accent" /> {name}
        </li>
      ))}
    </ul>
  );
}

/** All parts on one server first, and later each on its own. The arrow and all boxes have the same middle. */
export function FromOneServer() {
  const label = "text-[14px] font-[560] text-fg-muted";
  return (
    <figure className="mb-7 grid items-center gap-x-6 gap-y-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,2.3fr)]">
      <strong className={label}>Today: one server</strong>
      <ServerBox label="One server" runs={parts} className="md:col-start-1 md:row-start-2" />
      <svg
        width="44"
        height="12"
        viewBox="0 0 44 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="text-accent max-md:my-4 max-md:rotate-90 max-md:justify-self-center md:col-start-2 md:row-start-2"
      >
        <path d="M1 6h41M37 1l5 5-5 5" />
      </svg>
      <strong className={`${label} md:col-start-3 md:row-start-1`}>Later: as many as you need</strong>
      <div className="grid gap-2 sm:grid-cols-3 md:col-start-3 md:row-start-2 md:gap-3">
        {parts.map((part) => (
          <ServerBox key={part[1]} label="A server of its own" runs={[part]} />
        ))}
      </div>
    </figure>
  );
}

/** One machine, and what runs on it side by side. */
function Machine({ name, runs }: { name: string; runs: readonly (readonly [IconName, string])[] }) {
  return (
    <figure className="grid gap-3.5 rounded-[14px] border border-line-strong bg-panel p-4">
      <strong className="text-[14px] font-[560] text-fg-muted">{name}</strong>
      <div className="grid auto-cols-fr grid-flow-col gap-2.5">
        {runs.map(([icon, part]) => (
          <span
            key={part}
            className="grid min-h-19 content-center justify-items-center gap-2 rounded-[10px] border border-line bg-raised px-1.5 py-2.5 text-center text-[15px] font-[560] sm:min-h-22"
          >
            <Icon name={icon} size={22} className="text-accent" /> {part}
          </span>
        ))}
      </div>
    </figure>
  );
}

/** The panel, the apps and their database on one server. */
export function OneServer() {
  return <Machine name="Your server" runs={parts} />;
}

/** The panel with demo data, on the computer of the reader. */
export function OwnComputer() {
  return (
    <Machine
      name="Your computer"
      runs={[
        ["panel", "Panel"],
        ["server", "Demo data"],
      ]}
    />
  );
}
