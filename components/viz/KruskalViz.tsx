"use client";
import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/StepPlayer";

type Edge = { u: number; v: number; w: number };
type NodePos = { id: number; x: number; y: number };

interface Step {
  comp: number[]; // 每个点所在连通分量 root
  mst: Edge[];
  considered?: Edge;
  accepted?: boolean;
  total: number;
  detail: string;
}

// 带路径压缩的并查集
class DSU {
  p: number[];
  r: number[];
  constructor(n: number) {
    this.p = Array.from({ length: n }, (_, i) => i);
    this.r = Array(n).fill(0);
  }
  find(x: number): number {
    while (this.p[x] !== x) { this.p[x] = this.p[this.p[x]]; x = this.p[x]; }
    return x;
  }
  unite(x: number, y: number): boolean {
    let rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.r[rx] < this.r[ry]) [rx, ry] = [ry, rx];
    this.p[ry] = rx;
    if (this.r[rx] === this.r[ry]) this.r[rx]++;
    return true;
  }
  roots(n: number): number[] {
    return Array.from({ length: n }, (_, i) => this.find(i));
  }
}

function runKruskal(n: number, edges: Edge[]): Step[] {
  const sorted = [...edges].sort((a, b) => a.w - b.w);
  const dsu = new DSU(n);
  const mst: Edge[] = [];
  let total = 0;
  const steps: Step[] = [{
    comp: dsu.roots(n), mst: [], total: 0,
    detail: `初始：${n} 个孤立顶点。边按权升序排序：${sorted.map(e => e.w).join(", ")}`,
  }];
  for (const e of sorted) {
    const ru = dsu.find(e.u), rv = dsu.find(e.v);
    if (ru !== rv) {
      dsu.unite(e.u, e.v);
      mst.push(e);
      total += e.w;
      steps.push({
        comp: dsu.roots(n), mst: [...mst], considered: e, accepted: true, total,
        detail: `考察边 (${e.u}, ${e.v}, w=${e.w})：两端不连通 → 纳入 MST（累计 ${total}）`,
      });
      if (mst.length === n - 1) break;
    } else {
      steps.push({
        comp: dsu.roots(n), mst: [...mst], considered: e, accepted: false, total,
        detail: `考察边 (${e.u}, ${e.v}, w=${e.w})：两端已连通 → 舍弃`,
      });
    }
  }
  steps.push({
    comp: dsu.roots(n), mst: [...mst], total,
    detail: `完成：MST 总权值 = ${total}`,
  });
  return steps;
}

const NODES: NodePos[] = [
  { id: 0, x: 100, y: 100 },
  { id: 1, x: 300, y: 60 },
  { id: 2, x: 500, y: 100 },
  { id: 3, x: 540, y: 260 },
  { id: 4, x: 340, y: 300 },
  { id: 5, x: 120, y: 260 },
  { id: 6, x: 300, y: 180 },
];
const EDGES: Edge[] = [
  { u: 0, v: 1, w: 7 },
  { u: 0, v: 5, w: 10 },
  { u: 1, v: 2, w: 8 },
  { u: 1, v: 6, w: 7 },
  { u: 2, v: 3, w: 5 },
  { u: 2, v: 6, w: 3 },
  { u: 3, v: 4, w: 9 },
  { u: 3, v: 6, w: 4 },
  { u: 4, v: 5, w: 15 },
  { u: 4, v: 6, w: 11 },
  { u: 5, v: 6, w: 12 },
];

const COMP_COLORS = ["#fbbf24", "#34d399", "#60a5fa", "#f472b6", "#a78bfa", "#f87171", "#22d3ee"];

export default function KruskalViz() {
  const steps = useMemo(() => runKruskal(NODES.length, EDGES), []);
  const W = 620, H = 340;

  return (
    <StepPlayer
      steps={steps}
      title="Kruskal 最小生成树构造"
      render={(s) => {
        // 根 → 颜色
        const uniqueRoots = Array.from(new Set(s.comp));
        const rootColor = new Map<number, string>();
        uniqueRoots.forEach((r, i) => rootColor.set(r, COMP_COLORS[i % COMP_COLORS.length]));
        const mstKeys = new Set(s.mst.map((e) => `${e.u}-${e.v}`));

        return (
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="overflow-x-auto flex-1">
              <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 480, maxWidth: 640 }}
                className="bg-ink-50 rounded border border-ink-200">
                {EDGES.map((e, i) => {
                  const a = NODES[e.u], b = NODES[e.v];
                  const inMst = mstKeys.has(`${e.u}-${e.v}`);
                  const isCur = s.considered === e;
                  return (
                    <g key={i}>
                      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                        stroke={
                          isCur ? (s.accepted ? "#10b981" : "#ef4444") :
                          inMst ? "#2563eb" : "#cbd5e1"
                        }
                        strokeWidth={isCur ? 3.5 : inMst ? 2.8 : 1.3}
                        strokeDasharray={isCur && !s.accepted ? "5 3" : ""}
                      />
                      <circle cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r={11} fill="#fff" stroke="#cbd5e1" />
                      <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 + 4}
                        textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">
                        {e.w}
                      </text>
                    </g>
                  );
                })}
                {NODES.map((n) => (
                  <g key={n.id}>
                    <circle cx={n.x} cy={n.y} r={20}
                      fill={rootColor.get(s.comp[n.id]) || "#fff"}
                      stroke="#1e293b" strokeWidth={1.8} />
                    <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e293b">
                      {n.id}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="text-xs lg:w-56 shrink-0">
              <div className="mb-2">
                <div className="font-semibold text-ink-700 mb-1">已加入 MST（{s.mst.length} 条）：</div>
                <div className="flex flex-wrap gap-1">
                  {s.mst.map((e, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-brand-50 border border-brand-200 font-mono">
                      {e.u}-{e.v} ({e.w})
                    </span>
                  ))}
                </div>
              </div>
              <div className="font-semibold text-ink-700 mb-1">连通分量着色：</div>
              <div className="flex flex-wrap gap-1">
                {uniqueRoots.map((r) => {
                  const members = s.comp.map((c, i) => c === r ? i : -1).filter(i => i >= 0);
                  return (
                    <span key={r} className="px-1.5 py-0.5 rounded border font-mono"
                      style={{ backgroundColor: rootColor.get(r), borderColor: "#1e293b33" }}>
                      {"{"}{members.join(",")}{"}"}
                    </span>
                  );
                })}
              </div>
              <div className="mt-3 text-ink-700">
                累计权值：<strong className="text-brand-700">{s.total}</strong>
              </div>
            </div>
          </div>
        );
      }}
      caption={(s) => <span>{s.detail}</span>}
    />
  );
}
