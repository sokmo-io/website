import { Icon } from "./icons";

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
