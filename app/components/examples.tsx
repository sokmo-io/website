import { useLayoutEffect, useState, useRef, type KeyboardEvent } from "react";
import { Icon } from "./icons";

const panels = [
  {
    title: "Logs",
    description: "Follow live output from the web server, workers and scheduler.",
    rows: [
      ["14:06:01", "web", "GET /up   200"],
      ["14:06:03", "worker", "SendReceipt started"],
      ["14:06:04", "worker", "SendReceipt done"],
      ["14:07:00", "scheduler", "schedule:run"],
    ],
  },
  {
    title: "Environment",
    description: "Reveal Config values while Secrets stay hidden.",
    rows: [
      ["APP_ENV", "Config", "production"],
      ["APP_KEY", "Secret", "••••••••"],
      ["DB_HOST", "Config", "127.0.0.1"],
      ["DB_PASSWORD", "Secret", "••••••••"],
    ],
  },
  {
    title: "Database",
    description: "Check database size, browse tables or open an SSH tunnel.",
    rows: [
      ["shop", "PostgreSQL", "64 MB"],
      ["orders", "Table", "32 MB"],
      ["products", "Table", "24 MB"],
      ["users", "Table", "8 MB"],
    ],
  },
  {
    title: "Queue",
    description: "See which jobs are pending or running and retry failed jobs.",
    rows: [
      ["default", "Pending", "12"],
      ["default", "Running", "2"],
      ["mail", "Running", "1"],
      ["mail", "Failed", "0"],
    ],
  },
];

export function Site() {
  const [selected, select] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  // Tabs size to their labels, so the indicator follows the selected tab's measured box
  // (transform only). Before hydration, CSS places it under the first tab.
  useLayoutEffect(() => {
    const list = tabs.current!;
    const place = () => {
      const button = list.querySelectorAll("button")[selected];
      list.style.setProperty("--tab-x", button.offsetLeft + "px");
      list.style.setProperty("--tab-w", String(button.offsetWidth));
      list.dataset.measured = "";
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selected]);
  function activate(index: number) {
    select(index);
    const list = tabs.current!;
    const button = list.querySelectorAll("button")[index];
    button.focus({ preventScroll: true });
    // Scroll just this strip. Changing a tab must not move the page vertically.
    const strip = list.parentElement!;
    strip.scrollTo({ left: button.offsetLeft + (button.offsetWidth - strip.clientWidth) / 2 });
  }

  function move(event: KeyboardEvent) {
    const positions: Record<string, number> = {
      ArrowLeft: (selected + panels.length - 1) % panels.length,
      ArrowRight: (selected + 1) % panels.length,
      Home: 0,
      End: panels.length - 1,
    };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    activate(positions[event.key]);
  }
  return (
    <div className="frame site">
      <div className="window-head">
        <Icon name="panel" /> Sites <span>/</span> shop <small>Example</small>
      </div>
      <div className="tab-strip">
        <div role="tablist" aria-label="Site tools" ref={tabs} onKeyDown={move}>
          {panels.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              role="tab"
              id={"tab-" + i}
              aria-controls={"panel-" + i}
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              onClick={() => activate(i)}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="tab-panels">
        {panels.map(({ title, description, rows }, i) => (
          <div
            role="tabpanel"
            key={title}
            tabIndex={selected === i ? 0 : -1}
            inert={selected !== i}
            id={"panel-" + i}
            aria-labelledby={"tab-" + i}
          >
            {rows.map(([key, kind, value], index) => (
              <div className="record" key={index}>
                <span>{key}</span>
                <span>{kind}</span>
                <span>{value}</span>
              </div>
            ))}
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Transcript() {
  return (
    <div className="frame transcript">
      <div className="window-head">
        <Icon name="terminal" />
        Codex <span>/</span> MCP <small>Example</small>
      </div>
      <div className="session">
        <p>
          <span>›</span> Roll back shop-api to the last good release.
        </p>
        <p>
          <Icon name="rollback" size={17} />
          sokmo.rollback_site
        </p>
        <p>
          <Icon name="check" size={17} />I rolled back shop-api.
        </p>
      </div>
      <div className="diary">
        <Icon name="diary" />
        Diary<span>Codex rolled back shop-api.</span>
      </div>
    </div>
  );
}
