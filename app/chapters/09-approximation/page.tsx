import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("09-approximation")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 09 章 · 近似算法</h1>
      <p>
        NP-hard 问题很难求精确最优。若能在多项式时间内求出&ldquo;离最优不太远&rdquo;的解，就足够实用。
        本章讲如何设计&ldquo;有可证保证&rdquo;的近似算法。
      </p>

      <h2>1. 近似比定义</h2>
      <p>设问题为最小化，<M>{"C^*(x)"}</M> 为最优解，<M>{"C(x)"}</M> 为算法解：</p>
      <MB>{"\\rho(n) = \\max_{|x| \\le n} \\frac{C(x)}{C^*(x)}"}</MB>
      <p>
        <M>{"\\rho = 2"}</M> 表示算法解至多为最优两倍。最大化问题用 <M>{"C^*/C"}</M> 类似定义。
      </p>

      <h2>2. 常见近似族</h2>
      <table>
        <thead><tr><th>记号</th><th>含义</th></tr></thead>
        <tbody>
          <tr><td><M>\rho</M>-近似</td><td>比率恒定</td></tr>
          <tr><td>PTAS</td><td>对任意 <M>\varepsilon &gt; 0</M>，存在 <M>(1+\varepsilon)</M>-近似算法，时间 <M>{"O(n^{f(\\varepsilon)})"}</M></td></tr>
          <tr><td>FPTAS</td><td>PTAS 且时间为 <M>{"\\text{poly}(n, 1/\\varepsilon)"}</M></td></tr>
          <tr><td>无近似</td><td>除非 P=NP，没多项式 <M>\rho</M>-近似</td></tr>
        </tbody>
      </table>

      <h2>3. 案例 1：顶点覆盖 2-近似</h2>
      <ol>
        <li>找任一条边 (u,v)；</li>
        <li>把 u 和 v 都放入覆盖集；</li>
        <li>删除所有与 u 或 v 相关的边；</li>
        <li>重复直到无边。</li>
      </ol>
      <Callout kind="proof">
        算法选了一个极大匹配 M（所选边两两不共享顶点），覆盖集 = 2|M|。任何顶点覆盖必须至少包含 M 中每条边的一个端点，故 OPT ≥ |M|。
        因此 <M>{"C \\le 2\\,\\text{OPT}"}</M>。
      </Callout>

      <h2>4. 案例 2：集合覆盖 ln n-近似（贪心）</h2>
      <p>
        每次选&ldquo;覆盖新元素最多&rdquo;的集合。可证 <M>{"\\rho \\le \\ln n + 1"}</M>。Feige 1998 证明除非 P=NP，近似比不能更好。
      </p>
      <DualCode
        python={`def greedy_set_cover(U, sets):
    remaining = set(U); chosen = []
    S = [set(s) for s in sets]
    while remaining:
        best = max(S, key=lambda s: len(s & remaining))
        chosen.append(best)
        remaining -= best
    return chosen
`}
        cpp={`// 类似结构，用 bitset 优化
`}
      />

      <h2>5. 案例 3：TSP</h2>
      <ul>
        <li><strong>度量 TSP (满足三角不等式)</strong>：MST + DFS 得到 2-近似；Christofides 1.5-近似（2021 Karlin-Klein-Oveis Gharan 改进到 <M>{"1.5 - \\varepsilon_0"}</M>）；</li>
        <li><strong>一般 TSP</strong>：无常数近似（除非 P=NP）；</li>
        <li><strong>欧几里得 TSP</strong>：Arora PTAS。</li>
      </ul>

      <h2>6. 案例 4：0/1 背包 FPTAS</h2>
      <Callout kind="idea">
        对价值做舍入 <M>{"\\lfloor v_i / K \\rfloor"}</M>，其中 <M>{"K = \\varepsilon V_{\\max}/n"}</M>；用标准 DP 求解舍入后的背包。
        可证结果 ≥ <M>{"(1 - \\varepsilon) \\text{OPT}"}</M>；复杂度 <M>{"O(n^3 / \\varepsilon)"}</M>。
      </Callout>

      <h2>7. 线性规划松弛 + 舍入</h2>
      <p>
        写出 ILP，放松为 LP，求解分数最优，再通过舍入得到整数解。
        典型应用：set cover LP + 随机舍入、facility location、scheduling。
      </p>

      <h2>8. 不可近似性 (Hardness of Approximation)</h2>
      <Callout kind="warn">
        <ul className="list-disc pl-5">
          <li>MAX 3-SAT：除非 P=NP，不能比 7/8 更好；</li>
          <li>Clique：<M>{"n^{1-\\varepsilon}"}</M> 不可近似；</li>
          <li>Metric TSP：若证明比 123/122 更好 ⇒ P=NP。
          </li>
        </ul>
      </Callout>

      <h2>9. 小结</h2>
      <Callout kind="note">
        近似算法是理论与实践的桥梁：理论上证明&ldquo;我能保证多差&rdquo;；实践上提供&ldquo;够用的&rdquo;解。
        <ul className="list-disc pl-5 mt-1">
          <li><em>Berkeley CS170</em> Ch. 9.2「Approximation Algorithms」：顶点覆盖 / TSP / 集合覆盖的经典证明；</li>
          <li><em>Williamson-Shmoys</em> <em>The Design of Approximation Algorithms</em>：本领域最完整教科书（免费 PDF）；</li>
          <li><em>Vazirani</em> <em>Approximation Algorithms</em>：LP 对偶视角的学习最佳资料。</li>
        </ul>
      </Callout>
    </ChapterLayout>
  );
}
