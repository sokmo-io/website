import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";

export function Code({ children }: { children?: ReactNode }) {
  const pre = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("");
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
    <div className="code">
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
