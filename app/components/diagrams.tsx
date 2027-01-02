import { Icon } from "./icons";

const parts = [
  ["panel", "Panel"],
  ["grid", "Your apps"],
  ["database", "Database"],
] as const;

/** All parts on one server first, and later each on its own. */
export function FromOneServer() {
  return (
    <figure className="growth">
      <strong className="growth-now">Today: one server</strong>
      <ul className="growth-server growth-one" aria-label="One server">
        {parts.map(([icon, name]) => (
          <li key={name}>
            <Icon name={icon} size={20} /> {name}
          </li>
        ))}
      </ul>
      <svg className="growth-way" width="44" height="12" viewBox="0 0 44 12" aria-hidden="true">
        <path d="M1 6h41M37 1l5 5-5 5" />
      </svg>
      <strong className="growth-later">Later: as many as you need</strong>
      <div className="growth-many">
        {parts.map(([icon, name]) => (
          <ul className="growth-server" key={name} aria-label="A server of its own">
            <li>
              <Icon name={icon} size={20} /> {name}
            </li>
          </ul>
        ))}
      </div>
    </figure>
  );
}

/** The panel, the apps and their database on one server. */
export function OneServer() {
  return (
    <div className="pair-room">
      <figure className="pair">
        <div className="machine">
          <strong>Your server</strong>
          <div className="machine-parts">
            <span>
              <Icon name="panel" size={22} /> Panel
            </span>
            <span>
              <Icon name="grid" size={22} /> Your apps
            </span>
            <span>
              <Icon name="database" size={22} /> Database
            </span>
          </div>
        </div>
      </figure>
    </div>
  );
}

/** The panel with demo data, on the computer of the reader. */
export function OwnComputer() {
  return (
    <div className="pair-room">
      <figure className="pair">
        <div className="machine">
          <strong>Your computer</strong>
          <div className="machine-parts">
            <span>
              <Icon name="panel" size={22} /> Panel
            </span>
            <span>
              <Icon name="server" size={22} /> Demo data
            </span>
          </div>
        </div>
      </figure>
    </div>
  );
}
