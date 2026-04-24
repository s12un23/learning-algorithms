"use client";
import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/StepPlayer";

interface Step {
  arr: number[];
  lo: number;
  hi: number;
  pivot: number;
  p: number;
  i: number;
  phase: "start" | "compare" | "swap" | "final" | "done";
  detail: string;
}

function partitionTrace(arr: number[]): Step[] {
  const a = [...arr];
  const steps: Step[] = [];

  function qs(lo: number, hi: number) {
    if (lo >= hi) return;
    const pivot = a[lo];
    let p = lo;
    steps.push({
      arr: [...a], lo, hi, pivot, p, i: lo + 1, phase: "start",
      detail: `选择 a[${lo}] = ${pivot} 作为基准`,
    });
    for (let i = lo + 1; i <= hi; i++) {
      steps.push({
        arr: [...a], lo, hi, pivot, p, i, phase: "compare",
        detail: `比较 a[${i}]=${a[i]} 与基准 ${pivot}`,
      });
      if (a[i] < pivot) {
        p++;
        if (p !== i) [a[p], a[i]] = [a[i], a[p]];
        steps.push({
          arr: [...a], lo, hi, pivot, p, i, phase: "swap",
          detail: `小于基准，p=${p}，交换 a[${p}] ↔ a[${i}]`,
        });
      }
    }
    [a[lo], a[p]] = [a[p], a[lo]];
    steps.push({
      arr: [...a], lo, hi, pivot, p, i: hi + 1, phase: "final",
      detail: `基准归位到 p=${p}`,
    });
    qs(lo, p - 1);
    qs(p + 1, hi);
  }

  qs(0, a.length - 1);
  steps.push({
    arr: [...a], lo: 0, hi: a.length - 1, pivot: 0, p: 0, i: 0, phase: "done",
    detail: `排序完成`,
  });
  return steps;
}

export default function QuickSortViz() {
  const [input, setInput] = useState("21 25 49 25 16 8 31 41");
  const arr = input.split(/\s+/).filter(Boolean).map(Number).filter((n) => !Number.isNaN(n));
  const steps = useMemo(() => partitionTrace(arr), [input]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <label className="text-sm text-ink-600">输入数组：</label>
        <input
          className="flex-1 min-w-[200px] px-2 py-1 text-sm font-mono rounded border border-ink-200 bg-white"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="text-xs px-2 py-1 rounded bg-ink-100 text-ink-700 hover:bg-ink-200"
          onClick={() => setInput(
            Array.from({ length: 8 }, () => Math.floor(Math.random() * 99)).join(" ")
          )}
        >
          随机
        </button>
      </div>

      <StepPlayer
        steps={steps}
        title="快速排序（Lomuto partition）"
        render={(s) => (
          <div>
            <div className="flex flex-wrap gap-1">
              {s.arr.map((v, idx) => {
                const inRange = idx >= s.lo && idx <= s.hi;
                const isPivot = idx === s.lo && s.phase !== "done";
                const isP = idx === s.p && s.phase !== "start" && s.phase !== "done";
                const isI = idx === s.i && s.phase === "compare";
                return (
                  <div
                    key={idx}
                    className={`relative w-10 h-10 flex items-center justify-center rounded border font-mono text-sm transition ${
                      isPivot
                        ? "bg-warm-200 border-warm-500 text-warm-700"
                        : isI
                        ? "bg-mint-200 border-mint-500 text-emerald-800"
                        : inRange
                        ? "bg-brand-100 border-brand-300 text-brand-800"
                        : "bg-white border-ink-200 text-ink-400"
                    }`}
                  >
                    {v}
                    {isP && (
                      <span className="absolute -top-4 text-[10px] text-brand-700 font-sans">p</span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-ink-500">
              <span><span className="inline-block w-3 h-3 bg-warm-200 border border-warm-500 rounded-sm mr-1"></span>基准 pivot</span>
              <span><span className="inline-block w-3 h-3 bg-mint-200 border border-mint-500 rounded-sm mr-1"></span>当前比较 i</span>
              <span><strong>p</strong>：分界点</span>
            </div>
          </div>
        )}
        caption={(s) => <span>{s.detail}</span>}
      />
    </div>
  );
}
