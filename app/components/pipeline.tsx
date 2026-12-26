import { useEffect, useState } from "react";
import { Icon } from "./icons";

const steps = [
  ["Push", "branch", "GitHub receives a new commit."],
  ["Build", "build", "GitHub Actions or your own server builds the release."],
  ["Verify", "shield", "Sokmo checks that the release is whole."],
  ["Migrate", "database", "Running database migrations."],
  ["Switch", "switch", "Switching releases and restarting services."],
  ["/up", "pulse", "Checking the new release."],
  ["Roll back", "rollback", "Health check failed. Restoring the previous release."],
] as const;

export function Pipeline() {
  const [run, setRun] = useState<{ broken: boolean; step: number }>({
    broken: true,
    step: steps.length,
  });
  const { broken, step } = run;
  const finished = step === steps.length;

  useEffect(() => {
    if (finished) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const advance = () =>
      setRun({
        broken,
        step: media.matches || (!broken && step === 5) ? steps.length : step + 1,
      });
    const timer = window.setTimeout(advance, step >= 5 ? 850 : 460);
    media.addEventListener("change", advance);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", advance);
    };
  }, [run]);

  function simulate(broken: boolean) {
    setRun({ broken, step: matchMedia("(prefers-reduced-motion: reduce)").matches ? steps.length : 0 });
  }

  return (
    <div className="pipeline frame" role="group" aria-label="Deploy simulator">
      <div className="window-head">
        <Icon name="branch" />
        shop-api <span>/</span> main <small>Simulator</small>
      </div>
      <ol>
        {steps.map(([label, icon], i) => {
          const failed = i === 5 && broken && step > i;
          const state = failed ? "failed" : step > i ? "done" : step === i ? "running" : "waiting";
          return (
            <li key={label} data-state={state} aria-current={state === "running" ? "step" : undefined}>
              <span className="node">
                <Icon name={failed ? "close" : i === 6 && !broken ? "check" : icon} size={20} />
              </span>
              {i === 6 && !broken ? "Live" : label}
              <span className="sr-only"> {state}</span>
            </li>
          );
        })}
      </ol>
      <div className="result" role="status">
        <span key={step}>
          {finished
            ? broken
              ? "Rolled back. The last good release is live."
              : "Health check passed. The new release is live."
            : steps[step][2]}
        </span>
      </div>
      <div className="actions">
        <button type="button" className="button" aria-pressed={!broken} onClick={() => simulate(false)}>
          Push a good release
        </button>
        <button type="button" className="button" aria-pressed={broken} onClick={() => simulate(true)}>
          Push a broken release
        </button>
      </div>
    </div>
  );
}
