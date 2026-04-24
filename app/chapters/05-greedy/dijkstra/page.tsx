import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import DijkstraViz from "@/components/viz/DijkstraViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="dijkstra">
      <h1>Dijkstra 单源最短路</h1>

      <p>
        1959 年 Edsger Dijkstra 花 20 分钟在咖啡厅想出来的算法，是图算法的常青树。前提：<strong>所有边权 ≥ 0</strong>。
        负权环下无意义，负权边（但无环）需用 Bellman-Ford 或 SPFA。
      </p>

      <h2>1. 算法</h2>
      <ol>
        <li>初始化 <code>dist[s] = 0</code>、其他 <code>dist[v] = ∞</code>；已确定集合 <M>S = \emptyset</M>；</li>
        <li>循环 V 次：
          <ul>
            <li>取 <M>{"v \\notin S"}</M> 且 <code>dist[v]</code> 最小的 v；</li>
            <li>把 v 加入 S；</li>
            <li>对 v 的每条出边 <code>{"(v, u, w)"}</code>：<em>松弛</em> <code>{"dist[u] = min(dist[u], dist[v] + w)"}</code>。</li>
          </ul>
        </li>
      </ol>

      <h2>2. 正确性（归纳）</h2>
      <Callout kind="proof">
        <strong>不变量</strong>：对所有 <M>{"v \\in S"}</M>，<code>dist[v]</code> 已是 s 到 v 的最短距离。
        <p className="mt-1 text-sm">
          归纳：假设在加入 v 之前不变量成立。v 是当前 <M>{"\\min dist"}</M> 的未确定点。若存在更短路径 <M>P</M>，
          <M>P</M> 从 s 出发，第一次&ldquo;跨越&rdquo;S 边界的那个点 <M>{"x \\notin S"}</M>。
          由非负权，<M>{"\\text{dist}(x) \\le \\text{len}(P) < \\text{dist}(v)"}</M>，与 v 是最小者矛盾。
        </p>
      </Callout>

      <Callout kind="warn" title="关键：非负权">
        正确性依赖&ldquo;非负权&rdquo;：有负权时，路径后段可能&ldquo;补救&rdquo;早段的高代价，&ldquo;当前最小&rdquo;不一定最终最小。
      </Callout>

      <h2>3. 交互可视化</h2>
      <DijkstraViz />

      <h2>4. 代码（堆优化）</h2>
      <DualCode
        title="Dijkstra (heap)"
        python={`import heapq

def dijkstra(n, adj, s):
    INF = float('inf')
    dist = [INF] * n; prev = [-1] * n
    dist[s] = 0
    pq = [(0, s)]
    while pq:
        d, v = heapq.heappop(pq)
        if d > dist[v]: continue
        for u, w in adj[v]:
            nd = d + w
            if nd < dist[u]:
                dist[u] = nd; prev[u] = v
                heapq.heappush(pq, (nd, u))
    return dist, prev

def path(prev, t):
    out = []
    while t != -1: out.append(t); t = prev[t]
    return list(reversed(out))
`}
        cpp={`using pli = pair<long long, int>;

vector<long long> dijkstra(int n, vector<vector<pair<int,int>>>& adj, int s){
    vector<long long> dist(n, LLONG_MAX);
    priority_queue<pli, vector<pli>, greater<pli>> pq;
    dist[s] = 0; pq.push({0, s});
    while (!pq.empty()) {
        auto [d, v] = pq.top(); pq.pop();
        if (d > dist[v]) continue;
        for (auto [u, w] : adj[v]) {
            long long nd = d + w;
            if (nd < dist[u]) { dist[u] = nd; pq.push({nd, u}); }
        }
    }
    return dist;
}
`}
      />

      <h2>5. 复杂度</h2>
      <table>
        <thead><tr><th>实现</th><th>时间</th></tr></thead>
        <tbody>
          <tr><td>朴素 (O(V²) 选 min)</td><td><M>{"O(V^2)"}</M></td></tr>
          <tr><td>二叉堆</td><td><M>{"O((V+E)\\log V)"}</M></td></tr>
          <tr><td>Fibonacci 堆</td><td><M>{"O(E + V\\log V)"}</M></td></tr>
          <tr><td>整数权 + 桶排</td><td><M>O(V+E+W)</M></td></tr>
        </tbody>
      </table>

      <h2>6. 变体与扩展</h2>
      <ul>
        <li><strong>记录路径</strong>：prev 数组回溯；</li>
        <li><strong>Dijkstra + A*</strong>：加启发式 <M>h(v)</M> 启发剪枝（要求 <M>h</M> consistent）；</li>
        <li><strong>双向 Dijkstra</strong>：从 s、t 两端同时扩展，常数优化；</li>
        <li><strong>k 短路径</strong>：Yen 算法，多次 Dijkstra + 禁边；</li>
        <li><strong>负权但无负环</strong>：Bellman-Ford O(VE)，或 Johnson 重赋权 + Dijkstra；</li>
        <li><strong>稀疏图所有点对最短</strong>：Johnson <M>{"O(V^2\\log V + VE)"}</M>。</li>
      </ul>

      <h2>7. Dijkstra = Prim 的&ldquo;路径版&rdquo;</h2>
      <Callout kind="insight">
        两者都用&ldquo;优先队列 + 松弛&rdquo;的模板；只是松弛规则不同。
        这也解释了为什么 Dijkstra 和 Prim 的堆优化代码几乎一模一样 —— 它们共享&ldquo;一般贪心图搜索&rdquo;范式。
      </Callout>

      <h2>8. 工程实现注意</h2>
      <ul>
        <li>Python heapq 是小根堆，直接可用；</li>
        <li>注意&ldquo;过时项&rdquo;：堆里可能有旧的 (dist, v) 对，用 <code>{"if d > dist[v]"}</code> 直接跳过；</li>
        <li>边权用 <code>long long</code> 防溢出；</li>
        <li>稀疏图邻接表；稠密图用邻接矩阵 + 朴素 Dijkstra 更快。</li>
      </ul>

      <Callout kind="note">
        竞赛中还有 SPFA（Bellman-Ford 队列优化），平均很快但最坏 O(VE)，被称为&ldquo;它死了&rdquo; —— 考竞赛时要特殊数据就挂。
        正权用 Dijkstra，负权用 Bellman-Ford 的观念最稳。
      </Callout>

      <LCBox chapter="05-greedy" topic="kruskal" />
    </ChapterLayout>
  );
}
