import { Icon } from "./icons";

/** How many servers: one for the panel, and one for the apps with their database. */
export function TwoServers() {
  return (
    <div className="pair-room">
      <figure className="pair">
        <div className="machine">
          <strong>First server</strong>
          <div className="machine-parts">
            <span>
              <Icon name="panel" size={22} /> Panel
            </span>
          </div>
        </div>
        <div className="pair-way">
          Sets up and deploys
          <i aria-hidden="true" />
        </div>
        <div className="machine">
          <strong>Second server</strong>
          <div className="machine-parts">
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

/** The panel, the apps and their database on one server. */
export function OneServer() {
  return (
    <div className="pair-room">
      <figure className="pair own">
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
      <figure className="pair own">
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
