import { Icon } from "./icons";

function Machine({ database = false }: { database?: boolean }) {
  return (
    <svg
      viewBox="0 0 132 130"
      width="132"
      height="130"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {database ? (
        <>
          <path d="M19 30v70a47 16 0 0 0 94 0V30" />
          <ellipse cx="66" cy="30" rx="47" ry="16" />
          <path d="M19 53a47 16 0 0 0 94 0M19 76a47 16 0 0 0 94 0" />
          {[51, 74, 97].map((y) => (
            <circle key={y} cx="30" cy={y} r="2" stroke="var(--accent)" />
          ))}
        </>
      ) : (
        [14, 50, 86].map((y) => (
          <g key={y} transform={`translate(8 ${y})`}>
            <rect width="116" height="30" rx="5" />
            <path d="M13 15h26" stroke="var(--accent)" />
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={`M${69 + i * 5} 12v6`} />
            ))}
          </g>
        ))
      )}
    </svg>
  );
}

export function Servers() {
  return (
    <figure className="network">
      <div>
        <Machine />
        App server
      </div>
      <div className="wire">
        Private network
        <span />
        <code>5432</code>
      </div>
      <div>
        <Machine database />
        Database server
      </div>
      <figcaption>
        <Icon name="lock" size={16} />
        Port 5432 from the app server only
      </figcaption>
    </figure>
  );
}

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

export function Isolation() {
  return (
    <section className="isolation" id="isolation">
      <div className="wrap">
        <h2>
          Each site gets its <br />
          own Unix user<span>.</span>
        </h2>
        <p>
          Sokmo limits memory and tasks per site. It blocks direct loopback TCP connections to other site
          accounts and keeps cloud metadata out of reach, even in a site’s SSH session.
        </p>
        <figure
          className="host"
          aria-label="Example server with three isolated sites. Connections between site accounts and to cloud metadata are blocked."
        >
          <figcaption>
            <Icon name="server" /> sg-prod-1
          </figcaption>
          <div className="accounts">
            {["shop", "api", "admin"].map((site, i) => (
              <div className="account" key={site}>
                <strong>
                  <Icon name="panel" />
                  {site}
                </strong>
                <code>
                  <Icon name="user" size={16} />
                  {site}
                </code>
                <code>127.0.0.1:{8001 + i}</code>
                <span className="blocked" aria-hidden="true">
                  <Icon name="close" />
                </span>
                <span className="blocked down" aria-hidden="true">
                  <Icon name="close" />
                </span>
              </div>
            ))}
          </div>
          <div className="metadata">
            <Icon name="lock" /> Cloud metadata <code>169.254.169.254</code>
          </div>
        </figure>
      </div>
    </section>
  );
}
