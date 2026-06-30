import { useState } from "react";

export default function CodeBlock({ language, children }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access denied — silently ignore, copy button simply won't confirm.
    }
  }

  return (
    <div className="my-3 overflow-hidden rounded-lg border border-ink-border bg-ink-950">
      <div className="flex items-center justify-between border-b border-ink-border px-3 py-1.5">
        <span className="font-mono text-xs text-mist-500">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="text-xs text-mist-400 transition-colors hover:text-mist-100"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="scrollbar-thin overflow-x-auto px-4 py-3">
        <code className="font-mono text-sm leading-relaxed text-mist-100">{children}</code>
      </pre>
    </div>
  );
}
