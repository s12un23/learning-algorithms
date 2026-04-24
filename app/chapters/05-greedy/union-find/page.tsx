import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="union-find">
      <h1>并查集 (Union-Find / Disjoint Set Union)</h1>

      <p>
        虽然它自己不是&ldquo;贪心算法&rdquo;，但 Kruskal 最小生成树、在线连通性检测、Tarjan 离线 LCA
        都离不开它。这个数据结构用<strong>极小的代码量实现极优的复杂度</strong>。
      </p>

      <h2>1. 接口</h2>
      <ul>
        <li><code>make(x)</code>：x 自成一集合；</li>
        <li><code>find(x)</code>：返回 x 所在集合的代表；</li>
        <li><code>union(x, y)</code>：合并 x、y 所在集合。</li>
      </ul>

      <h2>2. 两大优化</h2>
      <h3>2.1 按秩合并 (Union by Rank)</h3>
      <p>
        &ldquo;秩&rdquo;是子树深度的上界。<strong>把秩小的树挂到秩大的树</strong>，防止树高无限长：
      </p>
      <ul>
        <li>单独操作 → 最坏树高 <M>{"\\log n"}</M>；</li>
        <li>单次 find / union <M>{"O(\\log n)"}</M>。</li>
      </ul>

      <h3>2.2 路径压缩 (Path Compression)</h3>
      <p>
        find 时把路径上所有节点直接挂到根。第一次 find 是 <M>{"O(\\log n)"}</M>，后续同一路径的 find 接近 <M>O(1)</M>。
      </p>

      <h2>3. 两者结合的均摊复杂度</h2>
      <Callout kind="insight" title="Ackermann 函数的倒数">
        Tarjan 1975 证明：按秩合并 + 路径压缩的并查集，m 次操作总时间 <M>{"O(m \\cdot \\alpha(n))"}</M>，
        其中 <M>\alpha</M> 是阿克曼函数的反函数。对<strong>所有宇宙中实际能遇到的 n</strong>，<M>{"\\alpha(n) \\le 4"}</M>。
        所以在实践中可视为&ldquo;每次操作 <M>O(1)</M>&rdquo;。
      </Callout>

      <h2>4. 代码</h2>
      <DualCode
        title="Union-Find"
        python={`class DSU:
    def __init__(self, n):
        self.p = list(range(n))
        self.r = [0] * n

    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]   # 路径压缩 (路径减半)
            x = self.p[x]
        return x

    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry: return False
        if self.r[rx] < self.r[ry]: rx, ry = ry, rx
        self.p[ry] = rx
        if self.r[rx] == self.r[ry]: self.r[rx] += 1
        return True
`}
        cpp={`struct DSU {
    vector<int> p, r;
    DSU(int n): p(n), r(n, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    bool unite(int x, int y) {
        int rx = find(x), ry = find(y);
        if (rx == ry) return false;
        if (r[rx] < r[ry]) swap(rx, ry);
        p[ry] = rx;
        if (r[rx] == r[ry]) r[rx]++;
        return true;
    }
};
`}
      />

      <h2>5. 加权并查集</h2>
      <Callout kind="idea">
        若要维护&ldquo;x 到根的距离&rdquo;或&ldquo;x 与根的差值&rdquo;（如经典&ldquo;食物链&rdquo;问题），可给每个节点加&ldquo;权重&rdquo;，find 时同步维护。
      </Callout>

      <h2>6. 应用地图</h2>
      <ul>
        <li><strong>Kruskal MST</strong>（下一页）：检测边两端是否在同集合；</li>
        <li><strong>连通性查询</strong>：动态加边，在线问连通；</li>
        <li><strong>等价类合并</strong>：带权&ldquo;食物链&rdquo;类问题；</li>
        <li><strong>Tarjan 离线 LCA</strong>：<M>{"O((n+q)\\alpha(n))"}</M>；</li>
        <li><strong>Maze 随机生成</strong>：Kruskal 法造迷宫；</li>
        <li><strong>Kirchhoff-Matrix 维护</strong>：生成树计数的辅助。</li>
      </ul>

      <h2>7. 常见易错</h2>
      <ul>
        <li>没有路径压缩会慢；</li>
        <li>忘记 <code>self.p[x] = self.find(self.p[x])</code>（递归 PC） 或迭代方式做压缩；</li>
        <li>按秩合并时秩更新漏掉&ldquo;相等则 +1&rdquo;；</li>
        <li>使用&ldquo;路径完全压缩&rdquo;（非递归递归都要把所有节点挂到根），最低 <M>\alpha(n)</M>；</li>
        <li>按&ldquo;树大小&rdquo;合并同样可达 <M>\alpha(n)</M>，常数稍优。</li>
      </ul>

      <Callout kind="note">
        教学小窍门：&ldquo;可以反证 Ackermann 反函数为什么实际上是 4&rdquo; —— 因为 <M>{"A(4, 2)"}</M> 比宇宙中原子数还多。
        所以 α(n) ≤ 4 对 n &lt; 10^80 都成立。
      </Callout>

      <LCBox chapter="05-greedy" topic="union-find" />
    </ChapterLayout>
  );
}
