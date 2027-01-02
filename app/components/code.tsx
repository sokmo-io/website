import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";

const names: Record<string, string> = {
  shell: "Terminal",
  yaml: "YAML",
  ini: ".env",
  rust: "Rust",
  go: "Go",
  text: "Text",
};

/** Code with a copy button. In the guides a bar over it says what it is. */
export function Code({
  children,
  "data-language": language,
}: {
  children?: ReactNode;
  "data-language"?: string;
}) {
  const pre = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const block = pre.current!;
    function update() {
      block.toggleAttribute("data-more", block.scrollLeft + block.clientWidth < block.scrollWidth - 1);
    }
    const observer = new ResizeObserver(update);
    observer.observe(block);
    block.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      block.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(""), 2200);
    return () => clearTimeout(timeout);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(pre.current!.textContent.trimEnd());
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  }
  const named = language !== undefined;
  return (
    <div
      className={`relative min-w-0 border border-line bg-panel
        after:pointer-events-none after:absolute after:bottom-px after:w-7 after:bg-[linear-gradient(to_right,transparent,var(--panel))]
        after:opacity-0 after:transition-opacity after:duration-150 after:ease-(--ease) has-[pre[data-more]]:after:opacity-100
        ${named ? "overflow-clip rounded-xl after:top-10.75 after:right-px [article>&]:my-[1.3em]" : "rounded-[10px] after:top-px after:right-12 [article>&]:my-[1.1em]"}`}
    >
      {named && (
        <span className="flex h-10.5 items-center gap-2 border-b border-line px-4 text-[13px] font-[540] text-fg-subtle">
          <Icon name={language === "shell" ? "terminal" : "file"} size={15} />
          {names[language] ?? language}
        </span>
      )}
      {/* The colours of the words come from Shiki, at build time, one for each theme. */}
      <pre
        ref={pre}
        tabIndex={0}
        className={`overflow-x-auto overscroll-x-contain pl-3.5 text-[13px] wrap-normal [&_code]:text-[length:inherit]
          [&_span[style]]:text-(--shiki-dark) light:[&_span[style]]:text-(--shiki-light)
          ${named ? "py-3.75 pr-4.5 leading-[1.75] sm:pl-4.5 sm:text-[13.5px]" : "mr-12 py-4.5 leading-[1.8] sm:pl-5 sm:text-[14px]"}`}
      >
        {children}
      </pre>
      <button
        type="button"
        className={`absolute grid w-11 place-items-center text-fg-subtle hover:text-accent ${named ? "top-0 right-0.5 h-10.5" : "top-1.5 right-0.75 h-11"}`}
        aria-label="Copy code"
        title="Copy code"
        onClick={copy}
      >
        <Icon name={status === "Copied" ? "check" : "copy"} size={16} />
      </button>
      <span
        role="status"
        className={`absolute rounded-md border border-line-strong bg-raised empty:border-0 empty:p-0 ${named ? "top-1.75 right-11.5 px-2.25 py-0.75 text-[12.5px]" : "-top-5 right-0 px-2.5 py-1 text-[14px]"}`}
      >
        {status}
      </span>
    </div>
  );
}
