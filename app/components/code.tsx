import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";

const names: Record<string, string> = { shell: "Terminal", yaml: "YAML", ini: ".env", rust: "Rust", go: "Go", text: "Text" };

/** Code with a copy button. In the guides a bar over it says what it is. */
export function Code({ children, "data-language": language }: { children?: ReactNode; "data-language"?: string }) {
  const pre = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const block = pre.current!;
    function update() {
      block.classList.toggle("more", block.scrollLeft + block.clientWidth < block.scrollWidth - 1);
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
  return (
    <div className={language ? "code code-named" : "code"}>
      {language && (
        <span className="code-name">
          <Icon name={language === "shell" ? "terminal" : "file"} size={15} />
          {names[language] ?? language}
        </span>
      )}
      <pre ref={pre} tabIndex={0}>
        {children}
      </pre>
      <button type="button" aria-label="Copy code" title="Copy code" onClick={copy}>
        <Icon name={status === "Copied" ? "check" : "copy"} size={16} />
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
