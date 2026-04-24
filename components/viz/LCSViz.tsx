"use client";
import { useMemo, useState } from "react";

type Arrow = "↖" | "↑" | "←" | null;

function lcsTable(X: string, Y: string) {
  const m = X.length, n = Y.length;
  const f: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const g: Arrow[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) {
      if (X[i - 1] === Y[j - 1]) {
        f[i][j] = f[i - 1][j - 1] + 1;
        g[i][j] = "↖";
      } else if (f[i - 1][j] >= f[i][j - 1]) {
        f[i][j] = f[i - 1][j];
        g[i][j] = "↑";
      } else {
        f[i][j] = f[i][j - 1];
        g[i][j] = "←";
      }
    }
  const trace = new Set<string>();
  let i = m, j = n;
  const lcs: string[] = [];
  while (i > 0 && j > 0) {
    trace.add(`${i},${j}`);
    if (g[i][j] === "↖") { lcs.push(X[i - 1]); i--; j--; }
    else if (g[i][j] === "↑") i--;
    else j--;
  }
  return { f, g, trace, lcs: lcs.reverse().join("") };
}

export default function LCSViz() {
  const [X, setX] = useState("ABCBDAB");
  const [Y, setY] = useState("BDCABA");
  const { f, g, trace, lcs } = useMemo(() => lcsTable(X, Y), [X, Y]);

  return (
    <div className="my-5 rounded-xl border border-ink-200 bg-white shadow-card p-4">
      <div className="flex flex-wrap gap-2 mb-3 text-sm">
        <label>X:
          <input className="ml-1 px-2 py-0.5 font-mono border border-ink-200 rounded w-28"
            value={X} onChange={e => setX(e.target.value.toUpperCase())}/>
        </label>
        <label>Y:
          <input className="ml-1 px-2 py-0.5 font-mono border border-ink-200 rounded w-28"
            value={Y} onChange={e => setY(e.target.value.toUpperCase())}/>
        </label>
        <span className="ml-auto text-ink-600">
          LCS 长度：<strong>{f[X.length][Y.length]}</strong> · 结果 <code className="bg-mint-100 px-1.5 py-0.5 rounded text-emerald-800 font-mono">{lcs || "∅"}</code>
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="border-collapse text-center text-xs font-mono">
          <thead>
            <tr>
              <th className="w-8 h-8"></th>
              <th className="w-8 h-8 bg-ink-50"></th>
              {Y.split("").map((c, j) => (
                <th key={j} className="w-8 h-8 bg-ink-50 text-brand-700">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="w-8 h-8 bg-ink-50"></th>
              <td className="w-8 h-8 bg-white border border-ink-200 text-ink-400">0</td>
              {Y.split("").map((_, j) => (
                <td key={j} className="w-8 h-8 bg-white border border-ink-200 text-ink-400">0</td>
              ))}
            </tr>
            {X.split("").map((xc, i) => (
              <tr key={i}>
                <th className="w-8 h-8 bg-ink-50 text-brand-700">{xc}</th>
                <td className="w-8 h-8 bg-white border border-ink-200 text-ink-400">0</td>
                {Y.split("").map((yc, j) => {
                  const onPath = trace.has(`${i + 1},${j + 1}`);
                  const diag = g[i + 1][j + 1] === "↖";
                  return (
                    <td key={j} className={`w-8 h-8 border border-ink-200 relative ${
                      onPath ? (diag ? "bg-mint-200 text-emerald-800" : "bg-brand-100 text-brand-800") : "bg-white text-ink-700"
                    }`}>
                      <span>{f[i + 1][j + 1]}</span>
                      <span className="absolute -top-0.5 -left-0.5 text-[9px] text-ink-400">
                        {g[i + 1][j + 1]}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-xs text-ink-500">
        绿色 ↖：匹配字符（计入 LCS）；蓝色 ↑/← ：回溯跳过。
      </div>
    </div>
  );
}
