import { Link } from "react-router";
import { TwoServers } from "./diagrams";
import { Brand, Github, Icon } from "./icons";
import { repo, roadmap } from "~/seo";

export function Announcement() {
  return (
    <a className="announce" href={roadmap}>
      <span className="announce-dot" aria-hidden="true" />
      <span>
        <strong>Sokmo v0.2</strong> is in development.<span className="announce-more"> It will be the first public release.</span>
      </span>
      <span className="announce-link">
        <span>
          <span className="announce-more">Follow the </span>roadmap
        </span>
        <Icon name="arrow" size={15} />
      </span>
    </a>
  );
}

export function Platforms() {
  return (
    <section className="platforms wrap" aria-label="Where Sokmo runs">
      <div>
        <h2>Runs on any Ubuntu 24.04 or 26.04 server</h2>
        <ul>
          <li>DigitalOcean</li>
          <li>Hetzner</li>
          <li>AWS</li>
          <li>Your own hardware</li>
        </ul>
      </div>
      <div>
        <h2>Built for Laravel</h2>
        <ul>
          <li>Laravel PHP</li>
          <li>Laravel for Rust</li>
          <li>Laravel for Go</li>
        </ul>
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Connect a server",
    text: "Run one command on a fresh Ubuntu server. Sokmo checks it, switches SSH to keys only and installs a database, Nginx or Caddy, and its signed agent.",
    visual: (
      <div className="step-visual">
        <Icon name="server" size={17} />
        <span className="mono">sg-prod-1</span>
        <span className="pill live">
          <span aria-hidden="true" /> Ready
        </span>
      </div>
    ),
  },
  {
    title: "Link a repository",
    text: "Pick a repository and branch. Sokmo reads what the app is and what it uses, fills in the form and writes a build file if the app needs one.",
    visual: (
      <div className="step-visual">
        <Github />
        <span className="mono">acme/shop-api</span>
        <span className="chip mono">main</span>
      </div>
    ),
  },
  {
    title: "Push to deploy",
    text: "GitHub Actions or your own server builds the release. Sokmo verifies it, migrates, switches traffic and checks /up, or puts the last good release back.",
    visual: (
      <div className="step-visual">
        <span className="pill live">
          <span aria-hidden="true" /> Live
        </span>
        <span className="mono quiet">/up 200 · 59 ms</span>
      </div>
    ),
  },
];

export function Steps() {
  return (
    <section id="how" className="wrap how">
      <h2 className="duo">
        Two servers, three steps. <span>One for the panel, one for your apps.</span>
      </h2>
      <TwoServers />
      <ol className="steps">
        {steps.map((step, i) => (
          <li key={step.title}>
            <span className="step-number mono">0{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {step.visual}
          </li>
        ))}
      </ol>
      <Link className="text-link" to="/get-started">
        Read the full guide <Icon name="arrow" size={16} />
      </Link>
    </section>
  );
}

const setupSteps = [
  "Packages",
  "Login account",
  "Key-only SSH",
  "PostgreSQL, MySQL or MariaDB",
  "Firewall and fail2ban",
  "Nginx or Caddy with HTTPS",
  "Signed agent",
];

function Spark() {
  const points = [14, 18, 16, 22, 19, 25, 21, 30, 26, 24, 33, 28, 36, 31, 29, 38, 34, 41];
  const d = points.map((y, i) => `${i ? "L" : "M"}${i * 12} ${48 - y}`).join(" ");
  return (
    <svg className="spark" width="204" height="48" viewBox="0 0 204 48" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={`${d} L204 48 L0 48 Z`} fill="var(--accent)" opacity="0.08" />
    </svg>
  );
}

const found = [
  ["Laravel", "13"],
  ["PHP", "8.5"],
  ["Inertia with React", "npm"],
  ["Queue and scheduler", "found"],
] as const;

// The end of security fixes, from php.net. The widths of the bars are in home.css.
const phpVersions = [
  ["8.6", 2030],
  ["8.5", 2029],
  ["8.4", 2028],
  ["8.3", 2027],
] as const;

function PhpVersions() {
  return (
    <ul className="versions">
      {phpVersions.map(([version, year]) => (
        <li key={version}>
          <span className="mono">PHP {version}</span>
          <span className="bar" aria-hidden="true">
            <span data-until={year} />
          </span>
          <span className="mono quiet">Dec {year}</span>
        </li>
      ))}
    </ul>
  );
}

const redisUses = [
  ["Cache", "Redis"],
  ["Queue", "Redis"],
  ["Laravel Horizon", "running"],
] as const;

// Who asks, for what, and whether Protection refuses it.
const requests = [
  ["A visitor", "/products", false],
  ["A scanner", "/.env", true],
  ["Too many sign-ins in a minute", "/login", true],
  ["A script that says it is a photo", "/avatar", true],
] as const;

function Backups() {
  return (
    <div className="nights">
      <ol>
        <li>
          <Icon name="database" size={18} /> shop <small>84 MB</small>
        </li>
        <li>
          <Icon name="lock" size={18} /> Encrypted
        </li>
        <li>
          <Icon name="bucket" size={18} /> Your bucket
        </li>
        <li className="tested">
          <Icon name="shield" size={18} /> Restored <small>every table is there</small>
        </li>
      </ol>
      <ul aria-label="A backup on each of 14 nights, two of them restored as a test">
        {Array.from({ length: 14 }, (_, i) => (
          <li key={i} data-tested={i % 7 === 6 || undefined}>
            <Icon name={i % 7 === 6 ? "shield" : "check"} size={14} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// The days with a failed check, counted from the oldest.
const watched = [
  ["shop.example.com", "99.96%", [31, 67]],
  ["api.example.com", "99.98%", [52]],
] as const;

function Uptime() {
  return (
    <div className="uptime">
      {watched.map(([site, share, failed]) => (
        <div key={site}>
          <p>
            <strong>{site}</strong>
            <span className="pill live">
              <span aria-hidden="true" /> Up
            </span>
            <span className="mono quiet">{share}</span>
          </p>
          <div className="days" aria-hidden="true">
            {Array.from({ length: 90 }, (_, i) => (
              <span key={i} data-failed={failed.some((day) => day === i) || undefined} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="wrap features">
      <h2 className="duo">
        Everything a Laravel app needs in production. <span>Without a single Dockerfile.</span>
      </h2>
      <div className="cells">
        <article className="cell wide">
          <h3>
            <strong>Servers set up the same way every time.</strong> Repeatable steps you can read in
            the repository and retry from the one that failed.
          </h3>
          <ul className="chips">
            {setupSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </article>
        <article className="cell">
          <h3>
            <strong>Metrics on every server.</strong> CPU, memory and disk, with an alert before a disk
            fills up.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · CPU, last 24 hours</figcaption>
            <Spark />
          </figure>
        </article>
        <article className="cell">
          <h3>
            <strong>Sokmo reads your repository.</strong> It sees the framework, its version and what
            the app needs, so you have less to fill in.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · acme/shop</figcaption>
            <ul className="found">
              {found.map(([what, value]) => (
                <li key={what}>
                  <Icon name="check" size={15} />
                  <span>{what}</span>
                  <span className="mono quiet">{value}</span>
                </li>
              ))}
            </ul>
          </figure>
        </article>
        <article className="cell wide">
          <h3>
            <strong>Backups that are tested.</strong> Encrypted copies of your databases go to your own
            S3-compatible bucket. Every week Sokmo restores the newest one to prove that it works.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · the last 14 nights</figcaption>
            <Backups />
          </figure>
        </article>
        <article className="cell">
          <h3>
            <strong>PHP for each site.</strong> Pick a version, and set memory, processes and upload
            size. Sokmo tries a change beside the running site first.
          </h3>
          <figure className="cell-visual">
            <figcaption>Security fixes until</figcaption>
            <PhpVersions />
          </figure>
        </article>
        <article className="cell">
          <h3>
            <strong>The Diary.</strong> A plain-language record of every change, made by a person, an
            agent or Sokmo itself.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · Diary</figcaption>
            <ul className="diary-lines">
              <li>
                <span className="mono quiet">14:02</span> Sokmo rolled back shop-api
              </li>
              <li>
                <span className="mono quiet">14:05</span> Codex read the worker logs
              </li>
              <li>
                <span className="mono quiet">14:09</span> Alex deployed 4f1c2ab
              </li>
            </ul>
          </figure>
        </article>
        <article className="cell">
          <h3>
            <strong>Alerts where your team already is.</strong> Deploys, rollbacks and full disks, sent
            to the channels you choose.
          </h3>
          <ul className="chips">
            <li>Email</li>
            <li>Slack</li>
            <li>Discord</li>
            <li>Telegram</li>
            <li>Webhooks</li>
          </ul>
        </article>
        <article className="cell">
          <h3>
            <strong>Redis for each site.</strong> A cache and a fast queue in memory, which no other
            site can reach. Laravel Horizon can run too, when your app has it.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · shop</figcaption>
            <ul className="found">
              {redisUses.map(([what, value]) => (
                <li key={what}>
                  <Icon name="check" size={15} />
                  <span>{what}</span>
                  <span className="mono quiet">{value}</span>
                </li>
              ))}
            </ul>
          </figure>
        </article>
        <article className="cell wide">
          <h3>
            <strong>Protection for each site.</strong> The web server turns away scanners and endless
            password tries before they reach your app. Watch first, then turn it on.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · Protection is on, with Nginx</figcaption>
            <ul className="guarded">
              {requests.map(([who, what, refused]) => (
                <li key={who} data-refused={refused || undefined}>
                  <Icon name={refused ? "close" : "check"} size={15} />
                  <span>{who}</span>
                  <span className="mono quiet">{what}</span>
                  <span>{refused ? "Refused" : "Let through"}</span>
                </li>
              ))}
            </ul>
          </figure>
        </article>
        <article className="cell wide">
          <h3>
            <strong>Status pages for your visitors.</strong> Show uptime and incidents on your own
            domain, with your own logo and colour.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · last 90 days</figcaption>
            <Uptime />
          </figure>
        </article>
        <article className="cell">
          <h3>
            <strong>Built for a phone too.</strong> Deploy, roll back or restart from anywhere, in a
            light or dark theme, or in your own colours.
          </h3>
          <figure className="cell-visual">
            <figcaption>Example · a site on a phone</figcaption>
            <div className="phone-actions" aria-hidden="true">
              <span className="pa-site">
                <span className="pill live">
                  <span aria-hidden="true" /> Up
                </span>
                <span className="mono">shop-api</span>
                <span className="mono quiet">4f1c2ab</span>
              </span>
              <span className="pa-buttons">
                <span className="pa-btn">
                  <Icon name="rollback" size={16} /> Roll back
                </span>
                <span className="pa-btn">
                  <Icon name="switch" size={16} /> Restart
                </span>
                <span className="pa-btn primary">
                  <Icon name="pulse" size={16} /> Deploy now
                </span>
              </span>
            </div>
          </figure>
        </article>
      </div>
    </section>
  );
}

const guards = [
  ["A closed firewall", "Only SSH, HTTP and HTTPS are open, and fail2ban blocks repeated failed logins."],
  ["One small, signed agent", "The panel's only root access. It accepts a fixed list of actions."],
  ["Keys only, checked first", "Sokmo confirms your key works before it turns password login off."],
  ["Passkeys and second factors", "Owners and admins sign in with a passkey or an authenticator code."],
  ["Encrypted database links", "A database on another server is reached over a private network or a checked TLS connection."],
  ["Every action recorded", "People, agents and Sokmo itself, in the Diary."],
] as const;

export function Guards() {
  return (
    <ul className="guards">
      {guards.map(([title, text]) => (
        <li key={title}>
          <Icon name="check" size={17} />
          <div>
            <strong>{title}</strong>
            <span>{text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

const faqs = [
  [
    "Is Sokmo ready for production?",
    "Not yet. Sokmo is in active development, and v0.2 will be the first public release. Every feature is tested end to end on real servers before it ships.",
  ],
  [
    "Which apps can I deploy?",
    "Laravel PHP, with PHP 8.3 to 8.6, Laravel for Rust and Laravel for Go. Other web apps are planned after v0.2.",
  ],
  [
    "Which servers can I use?",
    "Any x86-64 server running Ubuntu 24.04 or 26.04 LTS with at least 1 GB of memory, from DigitalOcean, Hetzner, AWS or your own hardware. It has to be a full machine with a public address. Containers don’t work.",
  ],
  [
    "Do I need Docker?",
    "No. Apps run as systemd services behind Nginx or Caddy, with HTTPS certificates that renew automatically.",
  ],
  [
    "What does it cost?",
    "Sokmo is free and open source under the MIT licence. You pay only your server provider. Sokmo Cloud, a hosted panel, is coming later.",
  ],
  [
    "What happens if the panel goes offline?",
    "Your sites keep running: they are services on your own servers. New deploys and monitoring go on when the panel is back. A deploy that was cut off is marked as failed, and you start it again.",
  ],
  [
    "Is it safe to let a coding agent deploy?",
    "You choose Read, Deploy or Admin access for each agent, and can limit and revoke it at any time. Every call is recorded in the Diary.",
  ],
] as const;

export function Faq() {
  return (
    <section id="faq" className="wrap faq">
      <h2 className="duo">
        Questions, answered. <span>Anything else, ask on GitHub.</span>
      </h2>
      <div className="faq-list">
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Icon name="plus" size={18} />
            </summary>
            <div className="faq-answer">
              <p>{a}</p>
            </div>
          </details>
        ))}
      </div>
      <a className="text-link" href={repo + "/discussions"}>
        Ask in GitHub Discussions <Icon name="arrow" size={16} />
      </a>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <h2>
          Your servers. Your apps.
          <br />
          <span>Deploys that check themselves.</span>
        </h2>
        <div className="actions justify-center">
          <Link className="button primary" to="/get-started">
            Get started
          </Link>
          <a className="button" href={repo}>
            <Github />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

const columns = [
  {
    title: "Product",
    links: [
      ["Features", "/#features"],
      ["Deploys", "/#deploy"],
      ["Security", "/#security"],
      ["Sokmo Cloud", "/#cloud"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Get started", "/get-started"],
      ["Documentation", "/docs"],
      ["Agents and MCP", "/docs/agents-and-mcp"],
      ["Changelog", "/changelog"],
    ],
  },
  {
    title: "Project",
    links: [
      ["GitHub", repo],
      ["Roadmap", roadmap],
      ["Discussions", repo + "/discussions"],
      ["Report a problem", repo + "/issues"],
      ["Brand", "/brand"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/privacy"],
      ["Cookies", "/cookies"],
      ["Your data rights", "/data-rights"],
      ["Terms", "/terms"],
      ["Acceptable use", "/acceptable-use"],
      ["Security policy", "/security"],
      ["Licence", repo + "/blob/main/LICENSE"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>The open-source server panel for Laravel apps.</p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              {col.links.map(([label, href]) =>
                href.startsWith("/") && !href.includes("#") ? (
                  <Link key={label} to={href}>
                    {label}
                  </Link>
                ) : (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ),
              )}
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sokmo. MIT licence.</span>
          <span className="status">
            <span aria-hidden="true" /> v0.2 in development
          </span>
        </div>
      </div>
    </footer>
  );
}
