"use client";
import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/StepPlayer";

interface Step {
  arr: number[];
  lo: number;
  hi: number;
  level: number;
  tag: "divide" | "base" | "merge";
  detail?: string;
  highlight?: number[];
}

function mergeSortTrace(arr: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...arr];

  function rec(lo: number, hi: number, level: number) {
    if (lo === hi) {
      steps.push({ arr: [...a], lo, hi, level, tag: "base", detail: `基础情形：a[${lo}]=${a[lo]}` });
      return;
    }
    steps.push({ arr: [...a], lo, hi, level, tag: "divide", detail: `划分 [${lo}, ${hi}]` });
    const mid = (lo + hi) >> 1;
    rec(lo, mid, level + 1);
    rec(mid + 1, hi, level + 1);
    const tmp: number[] = [];
    let i = lo, j = mid + 1;
    while (i <= mid && j <= hi) tmp.push(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= mid) tmp.push(a[i++]);
    while (j <= hi) tmp.push(a[j++]);
    for (let k = 0; k < tmp.length; k++) a[lo + k] = tmp[k];
    steps.push({
      arr: [...a],
      lo,
      hi,
      level,
      tag: "merge",
      detail: `合并 [${lo}, ${mid}] 和 [${mid + 1}, ${hi}]`,
      highlight: Array.from({ length: hi - lo + 1 }, (_, k) => lo + k),
    });
  }
  rec(0, arr.length - 1, 0);
  return steps;
}

export default function MergeSortViz() {
  const [input, setInput] = useState("21 25 49 25 16 8 31 41");
  const arr = input.split(/\s+/).filter(Boolean).map(Number).filter((n) => !Number.isNaN(n));
  const steps = useMemo(() => mergeSortTrace(arr), [input]);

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
        title="归并排序过程"
        render={(s) => (
          <div>
            <div className="flex flex-wrap gap-1">
              {s.arr.map((v, idx) => {
                const inRange = idx >= s.lo && idx <= s.hi;
                const high = s.highlight?.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`w-10 h-10 flex items-center justify-center rounded border font-mono text-sm transition ${
                      high
                        ? "bg-mint-200 border-mint-500 text-emerald-900"
                        : inRange
                        ? "bg-brand-100 border-brand-400 text-brand-800"
                        : "bg-white border-ink-200 text-ink-500"
                    }`}
                  >
                    {v}
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex gap-3 text-xs text-ink-500">
              <span><span className="inline-block w-3 h-3 bg-brand-100 border border-brand-400 rounded-sm mr-1"></span>当前子数组区间</span>
              <span><span className="inline-block w-3 h-3 bg-mint-200 border border-mint-500 rounded-sm mr-1"></span>刚刚合并完成</span>
            </div>
          </div>
        )}
        caption={(s) => (
          <span>
            层级 <strong>{s.level}</strong>，操作 <strong>{s.tag}</strong>：{s.detail}
          </span>
        )}
      />
    </div>
  );
}
