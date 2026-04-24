"use client";
import { useState } from "react";

interface CodeProps {
  lang?: string;
  title?: string;
  children: string;
}

export function Code({ lang = "python", title, children }: CodeProps) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };
  return (
    <div className="my-4 rounded-lg border border-ink-200 bg-white overflow-hidden shadow-card">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-ink-100 bg-ink-50">
        <span className="text-xs text-ink-500 font-mono">{title ?? lang}</span>
        <button
          onClick={onCopy}
          className="text-xs text-ink-500 hover:text-brand-600 transition"
        >
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      <pre className="m-0 p-4 overflow-x-auto text-[13px] leading-6 font-mono text-ink-800 bg-white whitespace-pre">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function DualCode({
  python,
  cpp,
  title,
}: {
  python: string;
  cpp: string;
  title?: string;
}) {
  const [tab, setTab] = useState<"py" | "cpp">("py");
  return (
    <div className="my-4 rounded-lg border border-ink-200 bg-white overflow-hidden shadow-card">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-ink-100 bg-ink-50">
        <div className="flex gap-1">
          <button
            className={`px-2 py-0.5 text-xs rounded ${
              tab === "py" ? "bg-brand-100 text-brand-700" : "text-ink-500"
            }`}
            onClick={() => setTab("py")}
          >
            Python
          </button>
          <button
            className={`px-2 py-0.5 text-xs rounded ${
              tab === "cpp" ? "bg-brand-100 text-brand-700" : "text-ink-500"
            }`}
            onClick={() => setTab("cpp")}
          >
            C++
          </button>
        </div>
        <span className="text-xs text-ink-400">{title}</span>
      </div>
      <pre className="m-0 p-4 overflow-x-auto text-[13px] leading-6 font-mono text-ink-800 bg-white whitespace-pre">
        <code>{tab === "py" ? python : cpp}</code>
      </pre>
    </div>
  );
}
