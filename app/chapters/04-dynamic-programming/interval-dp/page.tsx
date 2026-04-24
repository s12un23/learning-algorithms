import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="interval-dp">
      <h1>区间 / 树形 / 状压 DP</h1>

      <p>本节为进阶 DP 做一次&ldquo;鸟瞰&rdquo;，归纳你在考研 / 竞赛最常遇到的 DP 家族。</p>

      <h2>1. 区间 DP</h2>
      <Callout kind="insight" title="模板">
        <MB>{"f(l, r) = \\text{op}_{\\,l \\le k < r}\\bigl(f(l, k),\\; f(k+1, r),\\; \\text{cost}(l, r, k)\\bigr)"}</MB>
        按长度递增填表。经典题：矩阵连乘、石子合并、最优三角剖分、回文切割。
      </Callout>
      <DualCode
        title="模板"
        python={`# 区间 DP 模板
for length in range(2, n+1):
    for l in range(1, n - length + 2):
        r = l + length - 1
        for k in range(l, r):
            f[l][r] = best(f[l][r], f[l][k] + f[k+1][r] + cost(l, r, k))
`}
        cpp={`for (int L = 2; L <= n; ++L)
  for (int l = 1; l + L - 1 <= n; ++l){
    int r = l + L - 1;
    for (int k = l; k < r; ++k)
        f[l][r] = best(f[l][r], f[l][k] + f[k+1][r] + cost(l,r,k));
  }
`}
      />

      <h2>2. 树形 DP</h2>
      <p>
        状态 <M>{"f(v, \\text{status})"}</M>，自底向上通过 DFS 合并子树信息。
        典型例题：
      </p>
      <ul>
        <li><strong>没有上司的舞会 / House Robber III</strong>（LeetCode 337）：<M>{"f(v, 0/1)"}</M> = v 不选 / 选的最大欢喜值；</li>
        <li><strong>树的重心</strong>：子树大小合并；</li>
        <li><strong>树上背包</strong>：<M>{"f(v, j)"}</M> = v 的子树中选 j 个顶点；</li>
        <li><strong>换根 DP</strong>：二次 DFS，把&ldquo;每个点做根&rdquo;复杂度做到 <M>O(n)</M>。</li>
      </ul>

      <DualCode
        title="树 DP：没有上司的舞会"
        python={`def dfs(u):
    f0, f1 = 0, h[u]         # 不选 / 选 u
    for v in children[u]:
        g0, g1 = dfs(v)
        f0 += max(g0, g1)    # u 不选，v 任意
        f1 += g0             # u 选，v 必不选
    return f0, f1
`}
        cpp={`pair<int,int> dfs(int u){
    int f0 = 0, f1 = h[u];
    for (int v : g[u]){
        auto [g0, g1] = dfs(v);
        f0 += std::max(g0, g1);
        f1 += g0;
    }
    return {f0, f1};
}
`}
      />

      <h2>3. 状态压缩 DP</h2>
      <p>
        用一个整数 <code>mask</code> 的位来表示&ldquo;已经处理了哪些元素 / 点&rdquo;。
        适合 <M>n \le 20</M> 的场景。
      </p>
      <Callout kind="idea" title="经典：TSP (Traveling Salesman)">
        <MB>{"f(\\text{mask}, v) = \\min_{u \\in \\text{mask}, u \\ne v}\\{f(\\text{mask} - v, u) + d(u, v)\\}"}</MB>
        复杂度 <M>{"O(2^n\\cdot n^2)"}</M>。n=20 时约 <M>{"4\\cdot 10^8"}</M>，勉强可行。
      </Callout>
      <DualCode
        python={`def tsp(d):
    n = len(d)
    INF = float('inf')
    f = [[INF]*n for _ in range(1 << n)]
    f[1][0] = 0       # 从点 0 出发
    for mask in range(1 << n):
        for v in range(n):
            if not (mask >> v) & 1: continue
            if f[mask][v] == INF: continue
            for u in range(n):
                if (mask >> u) & 1: continue
                nm = mask | (1 << u)
                nv = f[mask][v] + d[v][u]
                if nv < f[nm][u]: f[nm][u] = nv
    full = (1 << n) - 1
    return min(f[full][v] + d[v][0] for v in range(1, n))
`}
        cpp={`int tsp(vector<vector<int>>& d){
    int n = d.size();
    vector<vector<int>> f(1<<n, vector<int>(n, INT_MAX));
    f[1][0] = 0;
    for (int mask = 1; mask < (1<<n); ++mask)
        for (int v = 0; v < n; ++v) {
            if (!((mask >> v) & 1)) continue;
            if (f[mask][v] == INT_MAX) continue;
            for (int u = 0; u < n; ++u) {
                if ((mask >> u) & 1) continue;
                f[mask | (1<<u)][u] = min(f[mask|(1<<u)][u], f[mask][v] + d[v][u]);
            }
        }
    int ans = INT_MAX, full = (1<<n) - 1;
    for (int v = 1; v < n; ++v)
        ans = min(ans, f[full][v] + d[v][0]);
    return ans;
}
`}
      />

      <h2>4. 数位 DP</h2>
      <p>
        求&ldquo;<M>[1, N]</M> 中满足某数字条件的个数&rdquo;。状态：位置 + 前导 0 + tight 标志 + 其他统计量。
        典型例题：&ldquo;不含连续 49 的数字个数&rdquo;、&ldquo;数字 3 出现的次数&rdquo;等。
      </p>

      <h2>5. 概率 / 期望 DP</h2>
      <p>转移对期望取加权平均：<M>{"E[f(s)] = \\sum p_{s\\to t} \\cdot E[f(t)] + \\text{cost}"}</M>。</p>
      <ul>
        <li>随机游走最短步数期望；</li>
        <li>随机走到某点的概率；</li>
        <li>Markov 链收敛期望。</li>
      </ul>

      <h2>6. DP + 数据结构优化</h2>
      <table>
        <thead><tr><th>场景</th><th>工具</th><th>效果</th></tr></thead>
        <tbody>
          <tr><td>区间最值转移</td><td>单调队列</td><td>O(n²) → O(n)</td></tr>
          <tr><td>二次函数形式转移</td><td>斜率优化 / 李超线段树</td><td>O(n²) → O(n log n)</td></tr>
          <tr><td>动态加点的 LIS</td><td>树状数组</td><td>O(n log n)</td></tr>
          <tr><td>左半影响右半</td><td>CDQ 分治</td><td>平均 O(n log² n)</td></tr>
          <tr><td>决策单调</td><td>四边形不等式</td><td>O(n³) → O(n²)</td></tr>
        </tbody>
      </table>

      <Callout kind="note">
        学 DP 进阶的最佳方法：把<strong>模板题</strong>每种都手敲一遍。然后当你看见新题，脑子里先问&ldquo;这是哪种状态结构？&rdquo;。
      </Callout>
    </ChapterLayout>
  );
}
