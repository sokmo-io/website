import { Link } from "react-router";
import { Icon } from "./icons";

/** The words that Sokmo sends, from the panel's `src/notifications/deployments.rs`. */
const messages = [
  {
    when: "now",
    title: "Rolled back shop-api",
    text: "Release a82fe10 failed at the step “Health check”. The previous release is live again.",
  },
  {
    when: "Tue",
    title: "Deployed 7c41d2e to shop-api",
    text: "The health check at /up passed. Started by a push.",
  },
];

const more = [
  { title: "See why.", text: "The deploy page shows the step that failed and what it said." },
  { title: "Go back yourself.", text: "Press Roll back and pick a release that is still on the server." },
];

export function Push() {
  return (
    <section id="deploy" className="wrap push">
      <div className="push-box">
        <div className="push-story">
          <h2>
            You push. <span>It breaks.</span> Sokmo puts it back.
          </h2>
          <p>
            Every release has to pass a health check. When one fails, the last good release comes back by
            itself.
          </p>
        </div>
        <figure className="handset">
          <figcaption className="sr-only">Two messages from Sokmo on a phone, through Telegram.</figcaption>
          <div className="handset-screen">
            <div className="handset-day" aria-hidden="true">
              Friday 6 March<b>18:42</b>
            </div>
            <ul>
              {messages.map(({ when, title, text }) => (
                <li key={title}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
                    />
                  </svg>
                  <div>
                    <strong>Sokmo</strong> <small>{when}</small>
                    <b>{title}</b>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </figure>
        <ul className="push-more">
          {more.map(({ title, text }) => (
            <li key={title}>
              <Link to="/docs/rollbacks">
                <span>
                  <strong>{title}</strong> {text}
                </span>
                <Icon name="arrow" size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
