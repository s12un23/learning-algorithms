import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("10-network-flow")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 10 章 · 网络流</h1>

      <p>
        图论里最具工程意义的模型：供应链、铁路调度、二部匹配、图像分割……都能建模为网络流。
        核心定理：<strong>最大流 = 最小割 (Max-Flow Min-Cut)</strong>。
      </p>

      <h2>1. 网络定义</h2>
      <p>
        有向图 <M>{"G=(V, E)"}</M> + 容量 <M>{"c: E \\to \\mathbb{R}^+"}</M> + 源 s + 汇 t。
        流 <M>{"f: E \\to \\mathbb{R}"}</M> 满足容量限制与流量守恒：
      </p>
      <MB>{"0 \\le f(u,v) \\le c(u,v), \\quad \\forall v \\ne s,t:\\; \\sum_u f(u,v) = \\sum_w f(v,w)"}</MB>
      <p>流值 <M>{"|f| = \\sum_v f(s, v)"}</M>。</p>

      <h2>2. 最大流 - 最小割定理</h2>
      <Callout kind="insight">
        对任意网络，<strong>最大流值 = 最小 (s,t)-割容量</strong>。
        该定理把&ldquo;求最大流&rdquo;与&ldquo;找最小割&rdquo;互为对偶。
      </Callout>

      <h2>3. 残留网络与增广路径</h2>
      <ul>
        <li>正向残留容量 <M>{"c_f(u, v) = c(u, v) - f(u, v)"}</M>；</li>
        <li>反向残留容量 <M>{"c_f(v, u) = f(u, v)"}</M>（撤销已有流）；</li>
        <li>若残留图中 s 可达 t，存在增广路径。沿路径推瓶颈容量。</li>
      </ul>

      <h2>4. Ford-Fulkerson 方法</h2>
      <DualCode
        title="Ford-Fulkerson"
        python={`def max_flow(cap, s, t, n):
    from collections import defaultdict
    flow = defaultdict(int)
    def bfs():
        parent = {s: None}
        q = [s]
        while q:
            u = q.pop(0)
            for v in range(n):
                if v not in parent and cap[u][v] - flow[(u,v)] + flow[(v,u)] > 0:
                    parent[v] = u
                    if v == t: return parent
                    q.append(v)
        return None
    total = 0
    while (p := bfs()):
        # 回溯找瓶颈
        cur = t; bottleneck = 1e18
        while p[cur] is not None:
            u = p[cur]
            bottleneck = min(bottleneck, cap[u][cur] - flow[(u,cur)] + flow[(cur,u)])
            cur = u
        cur = t
        while p[cur] is not None:
            u = p[cur]
            flow[(u,cur)] += bottleneck
            flow[(cur,u)] -= bottleneck
            cur = u
        total += bottleneck
    return total
`}
        cpp={`// 使用邻接表 + rev 指针：Edmonds-Karp O(VE²)
`}
      />

      <h2>5. 算法复杂度</h2>
      <table>
        <thead><tr><th>算法</th><th>复杂度</th></tr></thead>
        <tbody>
          <tr><td>Ford-Fulkerson (DFS, 整数容量)</td><td>O(E · |f|)</td></tr>
          <tr><td>Edmonds-Karp (BFS)</td><td>O(VE²)</td></tr>
          <tr><td>Dinic</td><td>O(V²E)，单位容量 O(E√V)</td></tr>
          <tr><td>Push-Relabel</td><td>O(V²√E) 或 O(V³)</td></tr>
          <tr><td>ISAP</td><td>Dinic 的工程优化</td></tr>
        </tbody>
      </table>

      <h2>6. 应用：二部图最大匹配</h2>
      <Callout kind="idea">
        左右两部 <M>L, R</M>，源 s → 每左点容量 1，每左点 → 每右点容量 1，每右点 → 汇 t 容量 1。
        最大流 = 最大匹配数。可 Dinic O(E√V)（Hopcroft-Karp）。
      </Callout>

      <h2>7. 应用：图像分割 (Min-Cut)</h2>
      <p>
        像素之间加边（相似度），前景、背景作为 s、t。求最小割即最佳分割。Boykov-Kolmogorov 算法是机器视觉标配。
      </p>

      <h2>8. 最小费用最大流 (MCMF)</h2>
      <p>
        每条边还有单位费用 <M>a(e)</M>。先求最大流中费用最小者。
        用 Bellman-Ford / SPFA 找最短增广路，或 Johnson 重赋权后 Dijkstra。
      </p>

      <h2>9. 整数性定理</h2>
      <Callout kind="insight">
        若所有容量为整数，必存在最大流使所有边流值为整数。这解释了为什么二部匹配 LP 有整数解（尽管 LP 一般不然）。
      </Callout>

      <h2>10. 课程与教材推荐</h2>
      <ul>
        <li><em>Berkeley CS170</em> Ch. 7「Linear Programming and Reductions」+ 网络流专题；</li>
        <li><em>MIT 6.046</em> Lecture 13 & 14：Max Flow / Min Cut 与 Edmonds-Karp；</li>
        <li><em>CLRS</em> Ch. 26；</li>
        <li><em>Ahuja-Magnanti-Orlin</em> <em>Network Flows</em>：业界圣经。</li>
      </ul>

      <h2>11. 应用地图</h2>
      <ul>
        <li>交通 / 网络 带宽规划；</li>
        <li>项目选择（最大闭合子图）；</li>
        <li>棒球淘汰判断；</li>
        <li>多源多汇 → 加超级源 / 超级汇；</li>
        <li>下界约束流 (supply-demand)。</li>
      </ul>
    </ChapterLayout>
  );
}
