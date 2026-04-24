"use client";
import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/StepPlayer";

type Edge = { u: number; v: number; w: number };
type NodePos = { id: number; x: number; y: number; label: string };

interface Step {
  dist: number[];
  prev: number[];
  inS: boolean[];
  current?: number; // 当前弹出的 v
  relaxed: { u: number; v: number; accepted: boolean }[]; // 本步松弛的边
  detail: string;
}

function runDijkstra(n: number, edges: Edge[], s: number): Step[] {
  const INF = Infinity;
  const adj: { to: number; w: number }[][] = Array.from({ length: n }, () => []);
  for (const e of edges) {
    adj[e.u].push({ to: e.v, w: e.w });
    adj[e.v].push({ to: e.u, w: e.w }); // 无向图
  }
  const dist = Array(n).fill(INF);
  const prev = Array(n).fill(-1);
  const inS = Array(n).fill(false);
  dist[s] = 0;
  const steps: Step[] = [{
    dist: [...dist], prev: [...prev], inS: [...inS],
    relaxed: [],
    detail: `初始化：dist[${s}] = 0，其他 = ∞`,
  }];
  for (let iter = 0; iter < n; iter++) {
    let v = -1, best = INF;
    for (let i = 0; i < n; i++)
      if (!inS[i] && dist[i] < best) { best = dist[i]; v = i; }
    if (v === -1) break;
    inS[v] = true;
    const relaxed: Step["relaxed"] = [];
    for (const { to: u, w } of adj[v]) {
      if (inS[u]) continue;
      const nd = dist[v] + w;
      if (nd < dist[u]) {
        dist[u] = nd; prev[u] = v;
        relaxed.push({ u: v, v: u, accepted: true });
      } else {
        relaxed.push({ u: v, v: u, accepted: false });
      }
    }
    steps.push({
      dist: [...dist], prev: [...prev], inS: [...inS],
      current: v, relaxed,
      detail: `选择 v = ${v}（dist = ${dist[v]}）加入 S；松弛 ${relaxed.length} 条出边`,
    });
  }
  return steps;
}

const DEFAULT_NODES: NodePos[] = [
  { id: 0, x: 80, y: 180, label: "0 (源)" },
  { id: 1, x: 240, y: 80, label: "1" },
  { id: 2, x: 400, y: 80, label: "2" },
  { id: 3, x: 240, y: 280, label: "3" },
  { id: 4, x: 520, y: 180, label: "4" },
  { id: 5, x: 400, y: 280, label: "5" },
];
const DEFAULT_EDGES: Edge[] = [
  { u: 0, v: 1, w: 7 },
  { u: 0, v: 3, w: 5 },
  { u: 1, v: 2, w: 8 },
  { u: 1, v: 3, w: 9 },
  { u: 2, v: 4, w: 5 },
  { u: 3, v: 5, w: 6 },
  { u: 1, v: 5, w: 7 },
  { u: 2, v: 5, w: 4 },
  { u: 4, v: 5, w: 8 },
];

export default function DijkstraViz() {
  const [nodes] = useState(DEFAULT_NODES);
  const [edges] = useState(DEFAULT_EDGES);
  const [source, setSource] = useState(0);
  const steps = useMemo(() => runDijkstra(nodes.length, edges, source), [nodes.length, edges, source]);

  const W = 620, H = 360;

  return (
    <div>
      <div className="mb-3 flex gap-2 items-center text-sm">
        <label>源点：</label>
        {nodes.map((n) => (
          <button
            key={n.id}
            onClick={() => setSource(n.id)}
            className={`px-2 py-0.5 rounded border text-xs ${
              source === n.id
                ? "bg-brand-600 text-white border-brand-600"
                : "bg-white text-ink-700 border-ink-200 hover:border-brand-400"
            }`}
          >
            {n.id}
          </button>
        ))}
      </div>

      <StepPlayer
        steps={steps}
        title="Dijkstra 单源最短路"
        render={(s) => {
          const relaxedMap = new Map<string, boolean>();
          for (const r of s.relaxed) {
            relaxedMap.set(`${r.u}-${r.v}`, r.accepted);
            relaxedMap.set(`${r.v}-${r.u}`, r.accepted);
          }
          return (
            <div className="flex flex-col md:flex-row gap-4">
              <div className="overflow-x-auto">
                <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: 480, maxWidth: 640 }}
                  className="bg-ink-50 rounded border border-ink-200">
                  {edges.map((e, i) => {
                    const a = nodes[e.u], b = nodes[e.v];
                    const key = `${e.u}-${e.v}`;
                    const relaxed = relaxedMap.has(key);
                    const accepted = relaxedMap.get(key);
                    const inTree = s.prev[e.v] === e.u || s.prev[e.u] === e.v;
                    return (
                      <g key={i}>
                        <line
                          x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                          stroke={
                            relaxed ? (accepted ? "#10b981" : "#f97316") :
                            inTree ? "#2563eb" : "#cbd5e1"
                          }
                          strokeWidth={relaxed ? 3 : inTree ? 2.5 : 1.5}
                        />
                        <circle cx={(a.x + b.x) / 2} cy={(a.y + b.y) / 2} r={10} fill="#fff" stroke="#cbd5e1" />
                        <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 + 3}
                          textAnchor="middle" fontSize={10} fontWeight={600} fill="#475569">
                          {e.w}
                        </text>
                      </g>
                    );
                  })}
                  {nodes.map((n) => {
                    const finalized = s.inS[n.id];
                    const current = s.current === n.id;
                    return (
                      <g key={n.id}>
                        <circle
                          cx={n.x} cy={n.y} r={20}
                          fill={current ? "#fbbf24" : finalized ? "#a7f3d0" : "#fff"}
                          stroke={current ? "#d97706" : finalized ? "#10b981" : "#475569"}
                          strokeWidth={2}
                        />
                        <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="#1e293b">
                          {n.id}
                        </text>
                        <text x={n.x} y={n.y - 26} textAnchor="middle" fontSize={11} fill="#2563eb" fontWeight={600}>
                          d={s.dist[n.id] === Infinity ? "∞" : s.dist[n.id]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="text-xs md:w-40 shrink-0">
                <div className="font-semibold text-ink-700 mb-1">dist 数组：</div>
                <table className="border-collapse font-mono">
                  <tbody>
                    {s.dist.map((d, i) => (
                      <tr key={i}>
                        <td className={`px-2 py-0.5 border border-ink-200 ${s.inS[i] ? "bg-mint-100 text-emerald-800" : "bg-white"}`}>
                          {i}{s.inS[i] ? " ✓" : ""}
                        </td>
                        <td className="px-2 py-0.5 border border-ink-200 bg-white">
                          {d === Infinity ? "∞" : d}
                        </td>
                        <td className="px-2 py-0.5 border border-ink-200 bg-white text-ink-500">
                          ←{s.prev[i] === -1 ? "·" : s.prev[i]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }}
        caption={(s) => (
          <div>
            <div>{s.detail}</div>
            <div className="mt-1 flex gap-3 text-[11px] text-ink-500">
              <span><span className="inline-block w-3 h-3 rounded-full bg-mint-200 border border-mint-500 mr-1"></span>已确定</span>
              <span><span className="inline-block w-3 h-3 rounded-full bg-amber-200 border border-amber-500 mr-1"></span>当前弹出</span>
              <span><span className="inline-block w-3 h-3 bg-mint-100 mr-1" style={{ borderTop: "3px solid #10b981" }}></span>本步松弛成功</span>
              <span><span className="inline-block w-3 h-3 mr-1" style={{ borderTop: "3px solid #f97316" }}></span>松弛失败</span>
              <span><span className="inline-block w-3 h-3 mr-1" style={{ borderTop: "3px solid #2563eb" }}></span>最短路径树边</span>
            </div>
          </div>
        )}
      />
    </div>
  );
}
