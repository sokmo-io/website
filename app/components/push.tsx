import { Link } from "react-router";
import { Icon } from "./icons";
import { Lead } from "./section";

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
    <section id="deploy" className="wrap py-14 md:py-[clamp(72px,7vw,104px)]">
      <div className="grid gap-x-10 overflow-clip rounded-[18px] border border-line bg-[color-mix(in_srgb,var(--panel)_60%,var(--bg))] bg-[radial-gradient(420px_380px_at_82%_38%,color-mix(in_srgb,var(--brand)_13%,transparent),transparent)] lg:grid-cols-[minmax(0,1fr)_440px]">
        <div className="px-5.5 pt-8.5 lg:self-center lg:py-14 lg:pr-0 lg:pl-14">
          <h2 className="text-[clamp(32px,8.8vw,52px)] leading-[1.06] font-[620] tracking-[-0.05em] text-balance lg:text-[clamp(44px,4.3vw,62px)]">
            You push.{" "}
            <span className="block text-[color-mix(in_srgb,var(--quiet)_72%,var(--bg))]">It breaks.</span>{" "}
            Sokmo puts it back.
          </h2>
          <Lead className="mt-4.5 max-w-[38ch] lg:mt-6.5">
            Every release has to pass a health check. When one fails, the last good release comes back by
            itself.
          </Lead>
        </div>
        <Handset />
        <ul className="grid border-t border-line lg:col-span-2 lg:grid-cols-2">
          {more.map(({ title, text }) => (
            <li
              key={title}
              className="not-first:border-t not-first:border-line lg:not-first:border-t-0 lg:not-first:border-l"
            >
              <Link
                to="/docs/rollbacks"
                className="group flex h-full items-center justify-between gap-6 px-5.5 py-4.5 text-balance text-fg-muted focus-visible:-outline-offset-3 lg:px-8 lg:py-6.5 lg:in-[li:first-child]:pl-14"
              >
                <span>
                  <strong className="font-[550] text-fg">{title}</strong> {text}
                </span>
                <Icon
                  name="arrow"
                  size={16}
                  className="text-fg-subtle transition-transform duration-160 ease-(--ease) group-hover:translate-x-0.75"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The phone stays dark in both themes, like a real one. On a narrow page it is small: no second screen in the screen. */
function Handset() {
  return (
    <figure className="mx-auto mt-7.5 h-79.5 w-67 rounded-t-[40px] bg-[linear-gradient(160deg,#59626d,#23292f_22%,#171b20_70%,#3b434c)] mask-b-from-74% mask-b-to-99% px-1.5 pt-1.5 lg:mt-15 lg:mr-16 lg:ml-0 lg:h-125 lg:w-auto lg:rounded-t-[58px] lg:px-2.25 lg:pt-2.25">
      <figcaption className="sr-only">Two messages from Sokmo on a phone, through Telegram.</figcaption>
      <div className="relative h-full rounded-t-[34px] bg-[#090c0f] bg-[radial-gradient(120%_70%_at_70%_0,#14453f,transparent_70%),radial-gradient(90%_60%_at_0_60%,#122a33,transparent_70%)] px-2 pt-9.5 text-[#f4f8f8] before:absolute before:top-2.5 before:left-1/2 before:h-5 before:w-17 before:-translate-x-1/2 before:rounded-full before:bg-black lg:rounded-t-[50px] lg:px-3.25 lg:pt-14.5 lg:before:top-3.5 lg:before:h-7.75 lg:before:w-28">
        <div className="text-center text-[13px] font-[550] text-[#dfe6ea] lg:text-[17px]" aria-hidden="true">
          Friday 6 March
          <b className="mt-0.5 mb-4 block text-[50px] leading-none font-semibold tracking-[-0.035em] text-[#f4f8f8] lg:mb-8 lg:text-[86px]">
            18:42
          </b>
        </div>
        <ul>
          {messages.map(({ when, title, text }) => (
            <li
              key={title}
              className="mt-1.75 flex gap-2.25 rounded-[18px] border border-[#ffffff14] bg-[#e9f3f21f] px-2.75 py-2.5 text-[12.5px] leading-[1.35] not-first:opacity-72 lg:mt-2.25 lg:gap-3 lg:rounded-3xl lg:px-3.75 lg:py-3.5 lg:text-[15px]"
            >
              {/* The plane in the logo is a hole: white shows through it, and the corners are blue. */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-7 rounded-[7px] bg-[radial-gradient(circle,white_60%,#26a5e4_61%)] text-[#26a5e4] lg:size-10 lg:rounded-[10px]"
              >
                <path
                  fill="currentColor"
                  d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
                />
              </svg>
              <div className="min-w-0 flex-1">
                <strong>Sokmo</strong>{" "}
                <small className="float-right text-[11.5px] text-[#b8c3c7] lg:text-[13px]">{when}</small>
                <b className="block font-medium">{title}</b>
                <p className="text-pretty text-[#dde5e7]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
