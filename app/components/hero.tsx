import { Link } from "react-router";
import { repo } from "~/seo";
import { Github, Icon } from "./icons";

// Routes terminate on the product frame. Each side uses the same pitch and via sizes.
function Traces() {
  return (
    <svg className="traces" viewBox="0 0 1440 550" aria-hidden="true">
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r=".9" fill="currentColor" />
        </pattern>
        <g id="board">
          <path fill="url(#dots)" opacity=".4" d="M-320 0H270V270H350V350H470V550H-320Z" />
          <g stroke="currentColor" fill="none" strokeLinejoin="round">
            <path d="M-320 90H70L170 190H250M-320 110H50L150 210H210M-320 170H50L110 230H170L290 350H370L450 430V550" />
            <path d="M-320 230H30L90 290H190L270 370H350L410 430V550M-320 310H170L250 390H330L370 430V550" />
            <path d="M-320 370H150L230 450V550M-320 390H110L190 470V550M-320 470H90L170 550" />
            <path d="M150 130H190L230 170H270M70 330H150L230 410H290L330 450V550" />
            {[
              [250, 190],
              [210, 210],
              [150, 130],
              [270, 170],
              [70, 330],
              [290, 410],
              [370, 350],
              [110, 390],
            ].map(([x, y]) => (
              <circle key={x + "-" + y} cx={x} cy={y} r="4" fill="var(--bg)" />
            ))}
          </g>
        </g>
      </defs>
      <use href="#board" />
      <use href="#board" transform="translate(1440 0) scale(-1 1)" />
      <g stroke="var(--brand)" strokeWidth="1.5" fill="var(--bg)">
        <path
          fill="none"
          opacity=".65"
          d="M90 290H190L270 370H350L410 430V550M1270 230L1150 350H1070L990 430V550M1290 370L1210 450V550"
        />
        {[
          [90, 290],
          [350, 370],
          [170, 190],
          [1270, 230],
          [1070, 350],
          [1290, 370],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.5" />
        ))}
        <path d="M30 110h20l16 16m1308 0 16-16h20M230 410h20m1080-20h20" fill="none" />
      </g>
    </svg>
  );
}

function Screen({ phone = false }: { phone?: boolean }) {
  const device = phone ? "phone" : "desktop";
  return (
    <picture className={device}>
      {!phone && (
        <source
          media="(max-width: 700px)"
          srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
        />
      )}
      <source media="(prefers-color-scheme: light)" srcSet={`/images/${device}-light.webp`} />
      <img
        width={phone ? 1170 : 2880}
        height={phone ? 2532 : 1800}
        src={`/images/${device}-dark.webp`}
        fetchPriority="high"
        alt={
          phone
            ? "The shop site after rollback, with a history of its health checks."
            : "Sokmo fleet overview showing three healthy sites after an automatic rollback."
        }
      />
    </picture>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <Traces />
      <div className="wrap relative">
        <h1>
          Deploy Laravel apps <br />
          to your own servers<span>.</span>
        </h1>
        <p>
          Sokmo is an open-source server panel for Laravel in Rust and Go. It rolls back failed deploys
          automatically.
        </p>
        <div className="actions justify-center">
          <Link className="button primary" to="/get-started">
            Get started
            <Icon name="arrow" size={17} />
          </Link>
          <a className="button" href={repo}>
            <Github />
            View on GitHub
          </a>
        </div>
        <div className="screens">
          <svg className="mobile-traces" viewBox="0 0 390 96" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeLinejoin="round">
              <path d="M0 12h47l54 54v30M0 32h37l54 54M0 52h27l44 44M390 12h-47l-54 54v30M390 32h-37l-54 54M390 52h-27l-44 44" />
              <path stroke="var(--brand)" d="M64 29l37 37M326 29l-37 37" />
              <circle cx="64" cy="29" r="3" fill="var(--bg)" stroke="var(--brand)" />
              <circle cx="326" cy="29" r="3" fill="var(--bg)" stroke="var(--brand)" />
            </g>
          </svg>
          <Screen />
          <Screen phone />
        </div>
      </div>
    </section>
  );
}
