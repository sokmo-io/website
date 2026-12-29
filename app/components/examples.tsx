import { Icon } from "./icons";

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
