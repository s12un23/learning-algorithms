import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import KruskalViz from "@/components/viz/KruskalViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="kruskal">
      <h1>Kruskal 最小生成树</h1>

      <p>
        给连通带权图 <M>G=(V, E, w)</M>，找一棵包含全部 <M>|V|</M> 个顶点、权值和最小的树。
        Kruskal (1956) 给出一个极其优美的贪心：<strong>按权排边，依次加入不成环的边</strong>。
      </p>

      <h2>1. 算法</h2>
      <ol>
        <li>将所有边按权升序排序；</li>
        <li>初始化并查集，每个顶点自成集合；</li>
        <li>遍历每条边 <M>(u, v, w)</M>：若 u、v 不在同一集合，则加入 MST 并合并集合；</li>
        <li>加满 <M>|V| - 1</M> 条边时结束。</li>
      </ol>

      <h2>2. 正确性（Cut Property）</h2>
      <Callout kind="proof" title="割性质 (Cut Property)">
        对图的任一割 <M>{"(S, V\\setminus S)"}</M>，<strong>横跨该割的最小权边</strong>必然在某棵 MST 中。
        <p className="mt-1 text-sm">
          证明：设最小生成树 T 不含该边 <M>e=(u,v)</M>，将 <M>e</M> 加入 T 形成唯一环，
          环中必有另一条跨割边 <M>e'</M>；去掉 <M>e'</M> 得到新树 T'，
          <M>{"w(T') \\le w(T)"}</M>。故 T' 也是 MST 且含 e。
        </p>
      </Callout>
      <p>
        Kruskal 的每一步都选&ldquo;不成环的最小边&rdquo; —— 这条边一定横跨某个&ldquo;两端还不在同一连通分量&rdquo;的割；
        由割性质，它必可纳入某 MST。再配合归纳：每一步构造的森林都是 MST 的<em>子图</em>。
      </p>

      <h2>3. 交互可视化</h2>
      <KruskalViz />

      <h2>4. 代码（并查集加速）</h2>
      <DualCode
        title="Kruskal"
        python={`class DSU:  # 同上页
    def __init__(self, n): self.p = list(range(n)); self.r = [0]*n
    def find(self, x):
        while self.p[x] != x: self.p[x] = self.p[self.p[x]]; x = self.p[x]
        return x
    def unite(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry: return False
        if self.r[rx] < self.r[ry]: rx, ry = ry, rx
        self.p[ry] = rx
        if self.r[rx] == self.r[ry]: self.r[rx] += 1
        return True

def kruskal(n, edges):
    # edges: list of (w, u, v)
    edges.sort()
    dsu = DSU(n)
    mst, total = [], 0
    for w, u, v in edges:
        if dsu.unite(u, v):
            mst.append((u, v, w)); total += w
            if len(mst) == n - 1: break
    return mst, total
`}
        cpp={`struct DSU { /* 见并查集页 */ };

long long kruskal(int n, vector<tuple<int,int,int>>& edges){
    sort(edges.begin(), edges.end());      // (w, u, v)
    DSU dsu(n);
    long long total = 0; int added = 0;
    for (auto& [w, u, v] : edges) {
        if (dsu.unite(u, v)) { total += w; if (++added == n - 1) break; }
    }
    return total;
}
`}
      />

      <h2>5. 复杂度</h2>
      <MB>{"O(E \\log E + E \\cdot \\alpha(V)) = O(E \\log V)"}</MB>
      <p>排序主导。<M>\alpha</M> 实际上几乎 O(1)。</p>

      <h2>6. Kruskal vs Prim</h2>
      <table>
        <thead><tr><th></th><th>Kruskal</th><th>Prim</th></tr></thead>
        <tbody>
          <tr><td>思路</td><td>挑边</td><td>长树</td></tr>
          <tr><td>数据结构</td><td>并查集 + 排序</td><td>优先队列</td></tr>
          <tr><td>复杂度</td><td><M>{"E \\log V"}</M></td><td><M>{"(V+E)\\log V"}</M> 或 <M>{"V^2"}</M>（邻接矩阵）</td></tr>
          <tr><td>适合</td><td>稀疏图</td><td>稠密图</td></tr>
        </tbody>
      </table>

      <h2>7. 变体</h2>
      <ul>
        <li><strong>最小瓶颈生成树</strong>：最大边权最小 —— 任意 MST 都是；</li>
        <li><strong>次小生成树</strong>：对每条非 MST 边 (u,v,w)，替换 MST 中 u-v 路径最大边得候选；</li>
        <li><strong>约束生成树</strong>：二分松弛 + Lagrangian；</li>
        <li><strong>离线动态 MST</strong>：LCT 可 <M>{"O(\\log n)"}</M> 增删边；</li>
        <li><strong>Borůvka 算法</strong>：MST 最古老算法，每轮每棵树选接入最小边，合并后轮数 <M>{"\\log n"}</M>；可并行。</li>
      </ul>

      <h2>8. 实际意义</h2>
      <Callout kind="note">
        MST 是网络设计（光缆铺设、电网建设）的基础。Facebook 数据中心间的光缆规划、Amazon 物流仓储连通、
        甚至聚类算法 (Single-Linkage Clustering) 都是 MST 的变体。
      </Callout>

      <LCBox chapter="05-greedy" topic="kruskal" />
    </ChapterLayout>
  );
}
