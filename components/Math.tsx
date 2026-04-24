"use client";
import { InlineMath, BlockMath } from "react-katex";

function toStr(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(toStr).join("");
  return "";
}

export function M({ children }: { children: React.ReactNode }) {
  return <InlineMath math={toStr(children)} />;
}

export function MB({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-3">
      <BlockMath math={toStr(children)} />
    </div>
  );
}
