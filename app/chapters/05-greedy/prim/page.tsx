import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="prim">
      <h1>Prim 最小生成树</h1>

      <p>
        Prim (1957) 与 Kruskal 一起是 MST 的两大经典算法。Prim 的思路<em>更像 Dijkstra</em>：
        <strong>从一个点出发，每次把离&ldquo;当前树&rdquo;最近的顶点加入</strong>。
      </p>

      <h2>1. 算法</h2>
      <ol>
        <li>任取一顶点 s 加入集合 <M>A</M>；</li>
        <li>维护 <code>dist[v]</code>：v 到 A 中最近顶点的距离；</li>
        <li>循环 <M>|V| - 1</M> 次：
          <ul>
            <li>取 <code>{"v* = argmin dist[v]"}</code>（<M>{"v \\notin A"}</M>）；</li>
            <li>把 <code>v*</code> 加入 A；</li>
            <li>用 <code>v*</code> 的出边松弛 <code>dist[]</code>。</li>
          </ul>
        </li>
      </ol>

      <h2>2. 正确性（Cut Property）</h2>
      <p>
        同样基于&ldquo;割性质&rdquo;：把 <M>A</M> 和 <M>V-A</M> 看作割，每次选的 <code>(u, v*)</code> 就是割上最小边，可纳入 MST。
      </p>

      <h2>3. 代码</h2>
      <DualCode
        title="Prim (heap)"
        python={`import heapq

def prim(n, adj):
    # adj: dict[v] -> list of (w, u)
    in_mst = [False] * n
    pq = [(0, 0)]    # (w, v)
    total = 0; edges = 0
    while pq and edges < n:
        w, v = heapq.heappop(pq)
        if in_mst[v]: continue
        in_mst[v] = True
        total += w; edges += 1
        for ww, u in adj[v]:
            if not in_mst[u]:
                heapq.heappush(pq, (ww, u))
    return total
`}
        cpp={`using pii = pair<int,int>;
long long prim(int n, vector<vector<pii>>& adj){
    vector<bool> in_mst(n, false);
    priority_queue<pii, vector<pii>, greater<pii>> pq;
    pq.push({0, 0});
    long long total = 0; int cnt = 0;
    while (!pq.empty() && cnt < n) {
        auto [w, v] = pq.top(); pq.pop();
        if (in_mst[v]) continue;
        in_mst[v] = true; total += w; cnt++;
        for (auto [ww, u] : adj[v])
            if (!in_mst[u]) pq.push({ww, u});
    }
    return total;
}
`}
      />

      <h2>4. 复杂度</h2>
      <table>
        <thead><tr><th>实现</th><th>时间</th><th>适用</th></tr></thead>
        <tbody>
          <tr><td>邻接矩阵 + O(V) 扫描</td><td><M>{"O(V^2)"}</M></td><td>稠密图</td></tr>
          <tr><td>二叉堆</td><td><M>{"O((V+E)\\log V)"}</M></td><td>稀疏图</td></tr>
          <tr><td>Fibonacci 堆</td><td><M>{"O(E + V\\log V)"}</M></td><td>理论最优</td></tr>
        </tbody>
      </table>

      <h2>5. 与 Dijkstra 的&ldquo;一行差别&rdquo;</h2>
      <Callout kind="idea">
        Prim 更新 <code>{"dist[u] = min(dist[u], w(v,u))"}</code>；Dijkstra 更新 <code>{"dist[u] = min(dist[u], dist[v] + w(v,u))"}</code>。
        一个只看&ldquo;入树最近边&rdquo;；另一个累加从源点的最短路径。
      </Callout>

      <h2>6. 何时选 Prim？</h2>
      <ul>
        <li>稠密图（邻接矩阵）：Prim <M>{"O(V^2)"}</M> 快于 Kruskal <M>{"O(E\\log V) = O(V^2\\log V)"}</M>；</li>
        <li>图以邻接表 / 流式给出，但不易排序所有边：Prim；</li>
        <li>有在线增加边的需求：Kruskal 更简单；</li>
        <li>如果要并行：Borůvka。</li>
      </ul>
    </ChapterLayout>
  );
}
