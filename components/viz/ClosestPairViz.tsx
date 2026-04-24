"use client";
import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/StepPlayer";

type P = { x: number; y: number; id: number };
interface Step {
  box: { x0: number; x1: number };
  mid?: number;
  d?: number;
  pair?: [P, P];
  stripe?: P[];
  phase: "divide" | "conquer" | "stripe" | "done";
  detail: string;
}

function dist(a: P, b: P) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function run(pts: P[]): Step[] {
  const steps: Step[] = [];
  const byX = [...pts].sort((a, b) => a.x - b.x);

  function rec(arr: P[], x0: number, x1: number): { d: number; pair: [P, P] } {
    if (arr.length <= 3) {
      let best: [P, P] = [arr[0], arr[1]];
      let bd = Infinity;
      for (let i = 0; i < arr.length; i++)
        for (let j = i + 1; j < arr.length; j++) {
          const d = dist(arr[i], arr[j]);
          if (d < bd) { bd = d; best = [arr[i], arr[j]]; }
        }
      steps.push({
        box: { x0, x1 }, phase: "conquer",
        d: bd, pair: best,
        detail: `基础情形（≤3 点）直接比较 · d=${bd.toFixed(2)}`,
      });
      return { d: bd, pair: best };
    }
    const mid = Math.floor(arr.length / 2);
    const midX = arr[mid].x;
    steps.push({
      box: { x0, x1 }, mid: midX, phase: "divide",
      detail: `按 x 中位数 ${midX.toFixed(1)} 切分为左右两半`,
    });
    const L = rec(arr.slice(0, mid), x0, midX);
    const R = rec(arr.slice(mid), midX, x1);
    const best = L.d <= R.d ? L : R;
    const d = best.d;
    const strip = arr.filter((p) => Math.abs(p.x - midX) < d).sort((a, b) => a.y - b.y);
    let bd = d;
    let bp: [P, P] = best.pair;
    for (let i = 0; i < strip.length; i++)
      for (let j = i + 1; j < strip.length && strip[j].y - strip[i].y < bd; j++) {
        const dd = dist(strip[i], strip[j]);
        if (dd < bd) { bd = dd; bp = [strip[i], strip[j]]; }
      }
    steps.push({
      box: { x0, x1 }, mid: midX, d: bd, pair: bp,
      stripe: strip, phase: "stripe",
      detail: `条带宽 2d=${(2*d).toFixed(2)}，扫描 ${strip.length} 个点 · 最终 d=${bd.toFixed(2)}`,
    });
    return { d: bd, pair: bp };
  }

  const res = rec(byX, 0, 100);
  steps.push({
    box: { x0: 0, x1: 100 }, d: res.d, pair: res.pair, phase: "done",
    detail: `最小距离 = ${res.d.toFixed(3)}`,
  });
  return steps;
}

const DEFAULT: P[] = [
  { x: 10, y: 20, id: 0 }, { x: 25, y: 60, id: 1 },
  { x: 35, y: 75, id: 2 }, { x: 40, y: 35, id: 3 },
  { x: 55, y: 50, id: 4 }, { x: 60, y: 80, id: 5 },
  { x: 70, y: 20, id: 6 }, { x: 80, y: 65, id: 7 },
  { x: 85, y: 40, id: 8 }, { x: 92, y: 15, id: 9 },
];

export default function ClosestPairViz() {
  const [pts, setPts] = useState<P[]>(DEFAULT);
  const steps = useMemo(() => run(pts), [pts]);

  const regen = () => {
    const n = 10;
    const s: P[] = Array.from({ length: n }, (_, i) => ({
      id: i,
      x: Math.round(Math.random() * 95 + 5),
      y: Math.round(Math.random() * 90 + 5),
    }));
    setPts(s);
  };

  const W = 500, H = 350;
  const sx = (x: number) => 30 + (x / 100) * (W - 60);
  const sy = (y: number) => H - 30 - (y / 100) * (H - 60);

  return (
    <div>
      <div className="mb-3 flex gap-2">
        <button
          className="text-xs px-2.5 py-1 rounded bg-ink-100 text-ink-700 hover:bg-ink-200"
          onClick={regen}
        >
          随机生成新点集
        </button>
      </div>
      <StepPlayer
        steps={steps}
        title="最近点对分治过程"
        render={(s) => (
          <svg width={W} height={H} className="bg-ink-50 rounded border border-ink-200">
            <rect x={sx(s.box.x0)} y={10} width={sx(s.box.x1) - sx(s.box.x0)} height={H - 20}
              fill="rgba(59,130,246,0.06)" stroke="#93c5fd" strokeDasharray="3 3" />
            {s.mid !== undefined && (
              <line x1={sx(s.mid)} y1={10} x2={sx(s.mid)} y2={H - 10}
                stroke="#f97316" strokeWidth={1.5} strokeDasharray="4 2" />
            )}
            {s.mid !== undefined && s.d !== undefined && s.phase === "stripe" && (
              <rect
                x={sx(s.mid - s.d)} y={10}
                width={sx(s.mid + s.d) - sx(s.mid - s.d)} height={H - 20}
                fill="rgba(250,204,21,0.15)" stroke="#fbbf24" strokeDasharray="2 2"
              />
            )}
            {s.pair && (
              <line
                x1={sx(s.pair[0].x)} y1={sy(s.pair[0].y)}
                x2={sx(s.pair[1].x)} y2={sy(s.pair[1].y)}
                stroke="#10b981" strokeWidth={2.5}
              />
            )}
            {pts.map((p) => {
              const onStripe = s.stripe?.includes(p);
              const inPair = s.pair && (p.id === s.pair[0].id || p.id === s.pair[1].id);
              return (
                <g key={p.id}>
                  <circle cx={sx(p.x)} cy={sy(p.y)} r={inPair ? 6 : onStripe ? 5 : 4}
                    fill={inPair ? "#10b981" : onStripe ? "#f59e0b" : "#3b82f6"} />
                  <text x={sx(p.x) + 6} y={sy(p.y) - 6} fontSize={10} fill="#5c6a86">p{p.id}</text>
                </g>
              );
            })}
          </svg>
        )}
        caption={(s) => <span>{s.detail}</span>}
      />
    </div>
  );
}
