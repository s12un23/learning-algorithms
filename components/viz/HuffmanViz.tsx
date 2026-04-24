"use client";
import { useMemo, useState } from "react";
import { StepPlayer } from "@/components/StepPlayer";

type Node = {
  id: number;
  label: string;
  freq: number;
  left?: Node;
  right?: Node;
};

interface Step {
  forest: Node[];
  merged?: Node;
  a?: Node;
  b?: Node;
  detail: string;
}

function build(input: { label: string; freq: number }[]): Step[] {
  let counter = 100;
  const clone = (n: Node): Node => ({
    ...n,
    left: n.left ? clone(n.left) : undefined,
    right: n.right ? clone(n.right) : undefined,
  });
  let forest: Node[] = input.map((x, i) => ({ id: i, ...x }));
  const steps: Step[] = [{
    forest: forest.map(clone),
    detail: `初始森林：${forest.length} 棵单结点树`,
  }];
  while (forest.length > 1) {
    forest.sort((a, b) => a.freq - b.freq);
    const a = forest.shift()!;
    const b = forest.shift()!;
    const m: Node = { id: counter++, label: "", freq: a.freq + b.freq, left: a, right: b };
    forest.push(m);
    steps.push({
      forest: forest.map(clone),
      a, b, merged: m,
      detail: `取出频率最小的 ${a.label || `·${a.freq}`} 和 ${b.label || `·${b.freq}`}，合并为 ${m.freq}`,
    });
  }
  return steps;
}

// 给每棵树计算叶子数 & 深度
function leafCount(n: Node): number {
  if (!n.left && !n.right) return 1;
  return (n.left ? leafCount(n.left) : 0) + (n.right ? leafCount(n.right) : 0);
}
function depth(n: Node): number {
  if (!n.left && !n.right) return 1;
  return 1 + Math.max(n.left ? depth(n.left) : 0, n.right ? depth(n.right) : 0);
}

interface LayoutCtx {
  unitW: number; // 每个叶子占用宽
  levelH: number; // 层高
}

function layout(
  node: Node,
  x: number,
  y: number,
  availW: number,
  ctx: LayoutCtx
): React.ReactNode[] {
  if (!node) return [];
  const out: React.ReactNode[] = [];
  const leftLeaves = node.left ? leafCount(node.left) : 0;
  const rightLeaves = node.right ? leafCount(node.right) : 0;
  const total = leftLeaves + rightLeaves;

  if (node.left) {
    const leftW = (availW * leftLeaves) / total;
    const lx = x - availW / 2 + leftW / 2;
    const ly = y + ctx.levelH;
    out.push(<line key={`el${node.id}`} x1={x} y1={y} x2={lx} y2={ly} stroke="#94a3b8" strokeWidth={1.2} />);
    out.push(<text key={`lw${node.id}`} x={(x + lx) / 2 - 10} y={(y + ly) / 2 - 2} fontSize={10} fill="#2563eb" fontWeight={600}>0</text>);
    out.push(...layout(node.left, lx, ly, leftW, ctx));
  }
  if (node.right) {
    const rightW = (availW * rightLeaves) / total;
    const rx = x + availW / 2 - rightW / 2;
    const ry = y + ctx.levelH;
    out.push(<line key={`er${node.id}`} x1={x} y1={y} x2={rx} y2={ry} stroke="#94a3b8" strokeWidth={1.2} />);
    out.push(<text key={`rw${node.id}`} x={(x + rx) / 2 + 4} y={(y + ry) / 2 - 2} fontSize={10} fill="#2563eb" fontWeight={600}>1</text>);
    out.push(...layout(node.right, rx, ry, rightW, ctx));
  }

  out.push(
    <g key={`n${node.id}`}>
      <circle
        cx={x}
        cy={y}
        r={18}
        fill={node.label ? "#fef3c7" : "#dbeafe"}
        stroke={node.label ? "#d97706" : "#2563eb"}
        strokeWidth={1.5}
      />
      <text x={x} y={node.label ? y - 3 : y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1e3a8a">
        {node.label || node.freq}
      </text>
      {node.label && (
        <text x={x} y={y + 9} textAnchor="middle" fontSize={9} fill="#6b7280">
          {node.freq}
        </text>
      )}
    </g>
  );
  return out;
}

export default function HuffmanViz() {
  const [input, setInput] = useState<string>("a:12 b:40 c:15 d:8 e:25");

  const parsed = input
    .split(/\s+/)
    .map((s) => {
      const [label, f] = s.split(":");
      return { label, freq: Number(f) };
    })
    .filter((x) => x.label && !isNaN(x.freq));

  const steps = useMemo(() => build(parsed), [input]);

  // 读最终树计算编码表
  const finalTree = steps[steps.length - 1].forest[0];
  const codes: Record<string, string> = {};
  (function walk(n: Node | undefined, path: string) {
    if (!n) return;
    if (!n.left && !n.right) codes[n.label] = path || "0";
    walk(n.left, path + "0");
    walk(n.right, path + "1");
  })(finalTree, "");

  const PADDING_X = 40;
  const LEVEL_H = 60;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <label className="text-sm text-ink-600">
          输入（<code>字符:频率</code> 空格分隔）：
        </label>
        <input
          className="flex-1 min-w-[240px] px-2 py-1 text-sm font-mono rounded border border-ink-200 bg-white"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <StepPlayer
        steps={steps}
        title="Huffman 树构造过程"
        render={(s) => {
          const totalLeaves = s.forest.reduce((acc, t) => acc + leafCount(t), 0);
          const maxD = Math.max(...s.forest.map(depth));
          const unitW = 72; // 每个叶子至少留这么宽
          const innerW = Math.max(totalLeaves * unitW, 520);
          const width = innerW + PADDING_X * 2;
          const height = maxD * LEVEL_H + 40;

          const ctx: LayoutCtx = { unitW, levelH: LEVEL_H };
          let cursor = PADDING_X;
          const out: React.ReactNode[] = [];
          s.forest.forEach((tree, idx) => {
            const leaves = leafCount(tree);
            const w = leaves * unitW;
            const cx = cursor + w / 2;
            out.push(...layout(tree, cx, 30, w, ctx));
            cursor += w + (idx < s.forest.length - 1 ? 24 : 0);
          });
          return (
            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                width="100%"
                preserveAspectRatio="xMidYMin meet"
                style={{ minWidth: Math.min(width, 720), maxWidth: "100%" }}
                className="bg-ink-50 rounded border border-ink-200"
              >
                {out}
              </svg>
            </div>
          );
        }}
        caption={(s) => <span>{s.detail}</span>}
      />

      {steps.length > 1 && (
        <div className="mt-3 p-3 bg-mint-50 border border-mint-200 rounded-lg">
          <div className="text-sm font-semibold text-emerald-800 mb-2">最终编码表：</div>
          <div className="flex flex-wrap gap-2 text-sm">
            {Object.entries(codes)
              .sort((a, b) => a[0].localeCompare(b[0]))
              .map(([k, v]) => (
                <span key={k} className="px-2 py-0.5 rounded bg-white border border-mint-200 font-mono">
                  {k} = <strong className="text-emerald-700">{v}</strong>
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
