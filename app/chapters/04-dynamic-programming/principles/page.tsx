import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="principles">
      <h1>DP 原理与设计范式</h1>

      <p>
        想把 DP 学透，必须先在脑中建立&ldquo;状态-转移&rdquo;的思维模型。
        本页不讲具体算法，只做一件事：给你一把&ldquo;瑞士军刀&rdquo;，用统一的视角看待所有 DP。
      </p>

      <h2>1. 从斐波那契说起</h2>
      <p>递归定义：<M>{"F(n) = F(n-1) + F(n-2)"}</M>，朴素递归：</p>
      <DualCode
        python={`def fib_bad(n):
    if n < 2: return n
    return fib_bad(n-1) + fib_bad(n-2)
# T(n) ≈ Φ^n 指数级
`}
        cpp={`long long fib_bad(int n){
    if (n < 2) return n;
    return fib_bad(n-1) + fib_bad(n-2);
}
`}
      />
      <Callout kind="insight" title="重复计算是万恶之源">
        <code>fib(5)</code> 会重复计算 <code>fib(2)</code> 多次。问题结构是一张 DAG，
        每个节点被多次访问 —— 这正是&ldquo;重叠子问题&rdquo;。
        <strong>任何子问题只解一次，缓存起来</strong>，就得到 <M>O(n)</M> DP。
      </Callout>

      <h2>2. 两种实现</h2>
      <DualCode
        title="fib memoization 记忆化递归"
        python={`from functools import lru_cache
@lru_cache(None)
def fib(n):
    if n < 2: return n
    return fib(n-1) + fib(n-2)
`}
        cpp={`long long memo[100];
long long fib(int n){
    if (n < 2) return n;
    if (memo[n]) return memo[n];
    return memo[n] = fib(n-1) + fib(n-2);
}
`}
      />
      <DualCode
        title="fib tabulation 自底向上"
        python={`def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
# 空间 O(1)
`}
        cpp={`long long fib(int n){
    long long a = 0, b = 1;
    for (int i = 0; i < n; ++i) { long long t = b; b += a; a = t; }
    return a;
}
`}
      />

      <h2>3. DP 的 DAG 视角</h2>
      <Callout kind="insight">
        把所有子问题看作<strong>有向无环图的结点</strong>，状态转移 <M>{"f(u) \\leftarrow \\oplus_v f(v)"}</M> 就是 DAG 上的边。
        求 <M>{"f(\\text{终点})"}</M> 等价于 DAG 上的<strong>最短/最长路径</strong>或&ldquo;归约求值&rdquo;。
        <p className="mt-1">这解释了：</p>
        <ul className="list-disc pl-5 mt-1">
          <li>为什么 DP 必须是无环的（若图有环，状态互相依赖，需要像 Bellman-Ford 迭代解）；</li>
          <li>为什么&ldquo;拓扑序&rdquo;就是 DP 填表顺序；</li>
          <li>为什么两点间 DP = 单源最长 / 最短路（最少硬币、最长递增子序列都能这样理解）。</li>
        </ul>
      </Callout>

      <h2>4. 最优子结构的&ldquo;剪切粘贴&rdquo;证明模板</h2>
      <Callout kind="proof">
        要证&ldquo;<M>P</M> 的最优解包含子问题 <M>P'</M> 的最优解&rdquo;：
        <ol className="list-decimal pl-5">
          <li>假设 <M>P</M> 的最优解 <M>S</M> 的某个片段 <M>{"S' \\subset S"}</M> 对应子问题 <M>P'</M>，但 <M>S'</M> 不是 <M>P'</M> 的最优解；</li>
          <li>存在更优的 <M>{"\\tilde S'"}</M> for <M>P'</M>；</li>
          <li>把 <M>S'</M> 在 <M>S</M> 中&ldquo;剪下&rdquo;，粘上 <M>{"\\tilde S'"}</M>，得到 <M>{"\\tilde S"}</M>；</li>
          <li><M>{"\\tilde S"}</M> 仍然是 <M>P</M> 的可行解、且更优；矛盾。</li>
        </ol>
      </Callout>

      <h2>5. 五步 DP 设计法（MIT 6.006 推荐）</h2>
      <ol>
        <li><strong>Subproblems</strong>：定义子问题是什么（一般用&ldquo;前缀 / 子串 / 子树 / 状态压缩&rdquo;）；</li>
        <li><strong>Guess</strong>：猜最后一步怎么做（枚举最后加的元素 / 切点 / 选/不选）；</li>
        <li><strong>Recurrence</strong>：列转移方程，取 min/max/sum/count；</li>
        <li><strong>Compute Order</strong>：确定依赖，拓扑序求解；</li>
        <li><strong>Answer</strong>：答案是哪个状态或聚合。</li>
      </ol>

      <h2>6. 状态的八种常见类型</h2>
      <table>
        <thead><tr><th>类型</th><th>状态例</th><th>代表问题</th></tr></thead>
        <tbody>
          <tr><td>线性前缀</td><td><M>f(i)</M></td><td>LIS、斐波那契</td></tr>
          <tr><td>二维网格</td><td><M>{"f(i,j)"}</M></td><td>LCS、编辑距离</td></tr>
          <tr><td>区间</td><td><M>{"f(l,r)"}</M></td><td>矩阵连乘、石子合并</td></tr>
          <tr><td>选/不选</td><td><M>{"f(i, c)"}</M></td><td>0/1 背包</td></tr>
          <tr><td>树形</td><td><M>{"f(v, 0/1)"}</M></td><td>树 DP、无上司舞会</td></tr>
          <tr><td>状压</td><td><M>{"f(\\text{mask})"}</M></td><td>TSP、状压旅行</td></tr>
          <tr><td>数位</td><td><M>{"f(i, \\text{tight})"}</M></td><td>区间 ≤N 中的某性质</td></tr>
          <tr><td>概率 / 期望</td><td><M>{"E[f(s)]"}</M></td><td>随机游走、期望步数</td></tr>
        </tbody>
      </table>

      <h2>7. DP 正确性的三件事</h2>
      <ul>
        <li><strong>状态定义无二义性</strong>：同一个 <M>{"(i, j)"}</M> 不能代表两件事；</li>
        <li><strong>转移覆盖所有情况</strong>：&ldquo;最后一步&rdquo;的所有可能都被枚举；</li>
        <li><strong>边界一致</strong>：最小规模直接写死，且被转移正确使用。</li>
      </ul>

      <h2>8. 常见优化清单</h2>
      <Callout kind="idea">
        <ul className="list-disc pl-5">
          <li><strong>滚动数组</strong>：只保留前一两层；</li>
          <li><strong>前缀和 / 后缀和</strong>：把区间求和转移变 O(1)；</li>
          <li><strong>单调队列 / 单调栈</strong>：区间最值转移 O(n)；</li>
          <li><strong>斜率优化</strong>：形如 <M>{"f(i) = \\min_j\\{f(j) + (a_i - b_j)^2\\}"}</M>；</li>
          <li><strong>决策单调性</strong>：每个 <M>i</M> 的最优决策点递增；</li>
          <li><strong>CDQ 分治</strong>：处理&ldquo;左半影响右半&rdquo;的转移。</li>
        </ul>
      </Callout>

      <h2>9. 心法</h2>
      <Callout kind="insight">
        DP 不是&ldquo;套公式&rdquo;的过程。它要求你：
        <ol className="list-decimal pl-5">
          <li>想清楚&ldquo;问题的状态&rdquo;（用尽量少的量刻画&ldquo;到某一步时的局势&rdquo;）；</li>
          <li>想清楚&ldquo;决策是什么&rdquo;（这一步可以怎么选）；</li>
          <li>合并 1 和 2：写出转移。
          </li>
        </ol>
        <p className="mt-1">
          如果你能把题目转述成&ldquo;我走到 <em>x</em> 这个局势下，最后一步可能是 A/B/C，那么……&rdquo;，大概率能写出来。
        </p>
      </Callout>
    </ChapterLayout>
  );
}
