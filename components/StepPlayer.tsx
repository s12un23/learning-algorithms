"use client";
import { useEffect, useRef, useState } from "react";

interface StepPlayerProps<T> {
  steps: T[];
  render: (step: T, index: number) => React.ReactNode;
  caption?: (step: T, index: number) => React.ReactNode;
  autoMs?: number;
  title?: string;
}

export function StepPlayer<T>({ steps, render, caption, autoMs = 900, title }: StepPlayerProps<T>) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (playing) {
      timer.current = window.setInterval(() => {
        setI((x) => {
          if (x + 1 >= steps.length) {
            setPlaying(false);
            return x;
          }
          return x + 1;
        });
      }, autoMs);
    }
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [playing, autoMs, steps.length]);

  const step = steps[i];

  return (
    <div className="my-5 rounded-xl border border-ink-200 bg-white shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-ink-100 bg-gradient-to-r from-brand-50 to-white">
        <div className="text-sm font-semibold text-ink-800">{title ?? "交互可视化"}</div>
        <div className="text-xs text-ink-500">
          步骤 {i + 1} / {steps.length}
        </div>
      </div>
      <div className="p-4">{render(step, i)}</div>
      {caption && (
        <div className="px-4 py-3 text-sm text-ink-600 bg-ink-50 border-t border-ink-100 leading-6">
          {caption(step, i)}
        </div>
      )}
      <div className="flex items-center gap-2 px-4 py-2.5 border-t border-ink-100 bg-white">
        <button
          className="px-2.5 py-1 text-xs rounded border border-ink-200 text-ink-600 hover:bg-ink-50 disabled:opacity-40"
          disabled={i === 0}
          onClick={() => setI(0)}
        >
          ⏮ 起点
        </button>
        <button
          className="px-2.5 py-1 text-xs rounded border border-ink-200 text-ink-600 hover:bg-ink-50 disabled:opacity-40"
          disabled={i === 0}
          onClick={() => setI((x) => Math.max(0, x - 1))}
        >
          ◀ 上一步
        </button>
        <button
          className="px-3 py-1 text-xs rounded bg-brand-600 text-white hover:bg-brand-700"
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? "⏸ 暂停" : "▶ 播放"}
        </button>
        <button
          className="px-2.5 py-1 text-xs rounded border border-ink-200 text-ink-600 hover:bg-ink-50 disabled:opacity-40"
          disabled={i >= steps.length - 1}
          onClick={() => setI((x) => Math.min(steps.length - 1, x + 1))}
        >
          下一步 ▶
        </button>
        <input
          type="range"
          min={0}
          max={steps.length - 1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          className="flex-1 ml-2 accent-brand-600"
        />
      </div>
    </div>
  );
}
