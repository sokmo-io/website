import { Fragment, useEffect } from "react";
import { Link } from "react-router";
import { image } from "~/images";
import { repo } from "~/seo";
import { themes } from "~/theme";
import { Github, Icon } from "./icons";

// Routes terminate on the product frame. Each side uses the same pitch and via sizes.
function Traces() {
  return (
    <svg
      className="absolute top-0 left-1/2 h-auto w-[max(100%,1280px)] max-w-[1600px] -translate-x-1/2 overflow-visible text-[color-mix(in_srgb,var(--brand)_21%,var(--bg))] max-md:hidden entering:animate-appear"
      width="1440"
      height="550"
      viewBox="0 0 1440 550"
      aria-hidden="true"
    >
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
          className="entering:animate-run entering:[stroke-dasharray:1]"
          pathLength="1"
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

export const phoneSize = "min(calc(78.96vw - 16px), 339px)";
export const desktopSize = "min(calc(83.66vw - 16px), 1075px)";
const insetSize = "min(calc(21.36vw - 16px), 263px)";

export function screenshotSet(device: "phone" | "desktop", theme: "light" | "dark") {
  const name = `${device}-${theme}`;
  const widths = device === "phone" ? [390, 585, 780] : [960, 1440, 1920];
  const original = device === "phone" ? 1170 : 2880;
  return [
    ...widths.map((w) => `${image(`${name}-${w}.webp`)} ${w}w`),
    `${image(`${name}.webp`)} ${original}w`,
  ].join(", ");
}

const frame = "absolute block border border-line-strong bg-raised p-1.75";
const only = { dark: "light:hidden", light: "dark:hidden" };

// Both themes are in the page, and CSS shows one. A lazy picture that is not shown is not loaded.
function Screens() {
  return themes.map((theme) => (
    <Fragment key={theme}>
      <picture
        className={`${frame} ${only[theme]} left-0 w-[94%] rounded-[20px] shadow-[0_16px_48px_#0002,inset_0_1px_#ffffff0a] max-md:inset-0 max-md:w-full max-md:overflow-hidden max-md:rounded-t-[32px] max-md:rounded-b-none max-md:mask-b-from-70% max-md:mask-b-to-100%`}
      >
        <source
          media="(max-width: 767px)"
          srcSet={screenshotSet("phone", theme)}
          sizes={phoneSize}
          width="1170"
          height="2532"
        />
        <img
          className="w-full rounded-[13px] outline-1 outline-line max-md:rounded-[25px]"
          width="2880"
          height="1800"
          src={image(`desktop-${theme}.webp`)}
          srcSet={screenshotSet("desktop", theme)}
          sizes={desktopSize}
          loading="lazy"
          fetchPriority="high"
          alt="A site in Sokmo after an automatic rollback: answer times, uptime, the last deploy and the releases."
        />
      </picture>
      <picture
        className={`${frame} ${only[theme]} top-[20%] right-0 w-[24%] rounded-[32px] shadow-[0_16px_48px_#0004,inset_0_1px_#ffffff15] max-md:hidden`}
      >
        <img
          className="w-full rounded-[25px] outline-1 outline-line"
          width="1170"
          height="2532"
          src={image(`phone-${theme}.webp`)}
          srcSet={screenshotSet("phone", theme)}
          sizes={insetSize}
          loading="lazy"
          decoding="async"
          alt="The list of sites on a phone, with the state and answer time of each one."
        />
      </picture>
    </Fragment>
  ));
}

export function Hero() {
  // The entrance plays once. Somebody who comes back from another page of the website has seen it.
  useEffect(
    () => () => {
      document.documentElement.dataset.entered = "";
    },
    [],
  );
  return (
    <section className="relative overflow-clip border-b border-line text-center">
      <Traces />
      <div className="wrap relative pt-[clamp(74px,6.3vw,102px)] max-md:w-[94%] max-md:pt-[clamp(24px,7vw,44px)]">
        <h1 className="text-[clamp(28px,9.5vw,58px)] leading-[1.08] font-[620] tracking-[-0.058em] text-balance md:text-[clamp(58px,6.1vw,86px)] md:leading-[1.035]">
          <span className="block entering:animate-rise">Deploy Laravel apps</span>{" "}
          <span className="block entering:animate-rise [--wait:60ms]">
            to your own servers<span className="text-(--brand)">.</span>
          </span>
        </h1>
        <p className="mx-auto mt-3.5 mb-4.5 w-[95%] max-w-107.5 text-base leading-[1.48] text-balance text-fg-muted [--wait:120ms] md:mt-6.5 md:mb-7.5 md:w-auto md:max-w-150 md:text-xl md:leading-[1.48] entering:animate-rise">
          Sokmo is an open-source server panel for Laravel in PHP, Rust and Go. It rolls back a broken release
          automatically.
        </p>
        <div className="actions justify-center [--wait:180ms] max-md:mx-auto max-md:w-[min(95%,430px)] entering:animate-rise">
          <Link className="button primary" to="/get-started">
            Get started
            <Icon name="arrow" size={17} />
          </Link>
          <a className="button" href={repo}>
            <Github />
            View on GitHub
          </a>
        </div>
        <div className="relative mx-auto mt-8 h-[clamp(112px,100svh_-_562px,300px)] w-[min(84%,355px)] md:mt-17 md:aspect-[2.05] md:h-auto md:w-auto entering:animate-[rise_740ms_var(--ease)_260ms_backwards]">
          <svg
            className="absolute -top-7.5 left-1/2 h-auto w-screen max-w-135 -translate-x-1/2 text-[color-mix(in_srgb,var(--brand)_30%,var(--bg))] md:hidden"
            width="390"
            height="96"
            viewBox="0 0 390 96"
            aria-hidden="true"
          >
            <g fill="none" stroke="currentColor" strokeLinejoin="round">
              <path d="M0 12h47l54 54v30M0 32h37l54 54M0 52h27l44 44M390 12h-47l-54 54v30M390 32h-37l-54 54M390 52h-27l-44 44" />
              <path stroke="var(--brand)" d="M64 29l37 37M326 29l-37 37" />
              <circle cx="64" cy="29" r="3" fill="var(--bg)" stroke="var(--brand)" />
              <circle cx="326" cy="29" r="3" fill="var(--bg)" stroke="var(--brand)" />
            </g>
          </svg>
          <Screens />
        </div>
      </div>
    </section>
  );
}
