import React from "react";

type Kind = "idea" | "warn" | "proof" | "note" | "insight";

const styles: Record<Kind, { bg: string; border: string; text: string; label: string }> = {
  idea: { bg: "bg-brand-50", border: "border-brand-200", text: "text-brand-800", label: "💡 核心洞察" },
  insight: { bg: "bg-mint-50", border: "border-mint-200", text: "text-emerald-800", label: "✦ 第一性原理" },
  warn: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-800", label: "⚠ 注意" },
  proof: { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-900", label: "□ 证明" },
  note: { bg: "bg-ink-50", border: "border-ink-200", text: "text-ink-700", label: "➤ 备注" },
};

export function Callout({
  kind = "idea",
  title,
  children,
}: {
  kind?: Kind;
  title?: string;
  children: React.ReactNode;
}) {
  const s = styles[kind];
  return (
    <div className={`my-4 border ${s.border} ${s.bg} ${s.text} rounded-lg px-4 py-3`}>
      <div className="font-semibold text-sm mb-1">{title ?? s.label}</div>
      <div className="text-sm leading-7">{children}</div>
    </div>
  );
}
