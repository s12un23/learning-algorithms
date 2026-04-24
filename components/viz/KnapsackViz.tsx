"use client";
import { useMemo, useState } from "react";

function solve(weights: number[], values: number[], C: number) {
  const n = weights.length;
  const f: number[][] = Array.from({ length: n + 1 }, () => Array(C + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let c = 0; c <= C; c++) {
      f[i][c] = f[i - 1][c];
      if (weights[i - 1] <= c)
        f[i][c] = Math.max(f[i][c], f[i - 1][c - weights[i - 1]] + values[i - 1]);
    }
  }
  // Traceback
  const picked: number[] = [];
  let c = C;
  for (let i = n; i > 0; i--) {
    if (f[i][c] !== f[i - 1][c]) {
      picked.push(i - 1);
      c -= weights[i - 1];
    }
  }
  picked.reverse();
  return { f, picked };
}

export default function KnapsackViz() {
  const [weightsStr, setWs] = useState("2 3 4 5");
  const [valuesStr, setVs] = useState("3 4 5 6");
  const [C, setC] = useState(8);

  const ws = weightsStr.split(/\s+/).filter(Boolean).map(Number);
  const vs = valuesStr.split(/\s+/).filter(Boolean).map(Number);
  const n = Math.min(ws.length, vs.length);
  const { f, picked } = useMemo(
    () => solve(ws.slice(0, n), vs.slice(0, n), C),
    [weightsStr, valuesStr, C]
  );
  const pickedSet = new Set(picked);

  return (
    <div className="my-5 rounded-xl border border-ink-200 bg-white shadow-card p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3 text-sm">
        <label>重量 w：
          <input className="ml-1 px-2 py-0.5 font-mono border border-ink-200 rounded w-40"
            value={weightsStr} onChange={(e) => setWs(e.target.value)} />
        </label>
        <label>价值 v：
          <input className="ml-1 px-2 py-0.5 font-mono border border-ink-200 rounded w-40"
            value={valuesStr} onChange={(e) => setVs(e.target.value)} />
        </label>
        <label>容量 C：
          <input className="ml-1 px-2 py-0.5 font-mono border border-ink-200 rounded w-16"
            type="number" value={C} onChange={(e) => setC(Math.max(0, Math.min(25, Number(e.target.value))))} />
        </label>
      </div>

      <div className="mb-2 text-sm">
        最优价值：<strong className="text-brand-700">{f[n][C]}</strong> ·
        选中物品：<code className="bg-mint-100 px-1.5 py-0.5 rounded text-emerald-800">
          {picked.map((i) => `#${i + 1}`).join(", ") || "∅"}
        </code>
      </div>

      <div className="overflow-x-auto">
        <table className="border-collapse text-center text-xs font-mono">
          <thead>
            <tr>
              <th className="w-8 h-8 bg-ink-50">i\c</th>
              {Array.from({ length: C + 1 }, (_, c) => (
                <th key={c} className="w-8 h-8 bg-ink-50 text-brand-700">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {f.map((row, i) => (
              <tr key={i}>
                <th className="w-8 h-8 bg-ink-50 text-brand-700">{i}</th>
                {row.map((v, c) => {
                  const highlight = i > 0 && pickedSet.has(i - 1);
                  return (
                    <td key={c} className={`w-8 h-8 border border-ink-200 ${
                      highlight ? "bg-warm-50" : "bg-white"
                    } text-ink-700`}>
                      {v}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
