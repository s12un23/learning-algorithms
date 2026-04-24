import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("08-np-complete")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 08 章 · NP 完全 (NP-Completeness)</h1>

      <p>
        前 7 章都在教你&ldquo;如何设计有效算法&rdquo;；本章告诉你<strong>有些问题可能根本没有多项式算法</strong>。
        P vs NP 是计算机科学第一大开放问题，Clay 数学所七大千禧难题之一，悬赏一百万美元。
      </p>

      <h2>1. 判定问题与语言</h2>
      <p>
        只讨论&ldquo;yes / no&rdquo;的判定问题。一个问题 = 一个语言 <M>{"L \\subseteq \\Sigma^*"}</M>。
        优化问题往往可以转成等价的判定问题（给定阈值 k，问有无解 ≥ k）。
      </p>

      <h2>2. 类 P 与类 NP</h2>
      <ul>
        <li><strong>P</strong>：可在多项式时间内<em>求解</em>的判定问题（确定性图灵机）；</li>
        <li><strong>NP</strong>：可在多项式时间内<em>验证</em>解的判定问题。等价于&ldquo;非确定性多项式时间可判定&rdquo;。</li>
      </ul>
      <Callout kind="insight">
        所有 P 都在 NP 中（能解就能验证）。是否 <strong>P = NP</strong>？目前答案不知道，但大家信 P ≠ NP。
      </Callout>

      <h2>3. 多项式归约 (Polynomial Reduction)</h2>
      <MB>{"A \\le_p B :\\iff \\exists\\, \\text{多项式可计算} f,\\; x \\in A \\Leftrightarrow f(x) \\in B"}</MB>
      <p>直观：&ldquo;解 B 就能解 A&rdquo;。若 <M>{"A \\le_p B, B \\in P"}</M>，则 <M>{"A \\in P"}</M>。</p>

      <h2>4. NP-hard 与 NP-complete</h2>
      <ul>
        <li><strong>NP-hard</strong>：对任意 <M>{"L \\in NP"}</M>，都有 <M>{"L \\le_p H"}</M>；即 H 至少和 NP 中最难的一样难；</li>
        <li><strong>NP-complete (NPC)</strong>：NP-hard 且自身在 NP 中。即&ldquo;在 NP 中最难的&rdquo;。</li>
      </ul>

      <h2>5. Cook-Levin 定理 (1971)</h2>
      <Callout kind="insight" title="第一个 NPC 问题">
        <strong>SAT</strong>（布尔可满足性）是 NP-complete。即：任何 NP 问题都可归约到 SAT。
        证明思路：把非确定图灵机 M 在输入 x 上的接受计算过程编码成一个 SAT 实例。
      </Callout>

      <h2>6. 归约图：从 SAT 生出的 NPC 家族</h2>
      <p>Karp 1972 证明 21 个 NPC 问题，形成&ldquo;归约链&rdquo;：</p>
      <MB>{"\\text{SAT} \\to 3\\text{-SAT} \\to \\text{Clique} \\to \\text{Vertex Cover} \\to \\text{Independent Set}"}</MB>
      <MB>{"\\text{3-SAT} \\to \\text{3-Coloring}, \\text{Hamilton Cycle} \\to \\text{TSP}"}</MB>
      <MB>{"\\text{SAT} \\to \\text{Subset Sum} \\to \\text{Knapsack}"}</MB>

      <h2>7. 常见 NPC 问题一览</h2>
      <table>
        <thead><tr><th>问题</th><th>描述</th></tr></thead>
        <tbody>
          <tr><td>SAT / 3-SAT</td><td>布尔公式可满足性</td></tr>
          <tr><td>Clique</td><td>图中是否有大小 k 的团</td></tr>
          <tr><td>Vertex Cover</td><td>顶点覆盖集 ≤ k</td></tr>
          <tr><td>Independent Set</td><td>独立集 ≥ k</td></tr>
          <tr><td>3-Coloring</td><td>图能否用 3 色涂色</td></tr>
          <tr><td>Hamilton Cycle / Path</td><td>存在经过所有顶点的回路</td></tr>
          <tr><td>TSP (判定版)</td><td>存在代价 ≤ k 的回路</td></tr>
          <tr><td>Subset Sum</td><td>存在子集和 = T</td></tr>
          <tr><td>0/1 Knapsack</td><td>存在子集满足约束且价值 ≥ V</td></tr>
          <tr><td>Partition</td><td>分两等和子集</td></tr>
        </tbody>
      </table>

      <h2>8. 如何证明某问题 NP-hard</h2>
      <ol>
        <li>选一个已知 NPC 问题 L（例如 3-SAT）；</li>
        <li>给出多项式归约 <M>{"L \\le_p H"}</M>：构造 f，证两方向等价；</li>
        <li>再证 H ∈ NP（多项式验证），即得 H 是 NPC。</li>
      </ol>

      <h2>9. 如果问题是 NP-hard 该怎么办？</h2>
      <Callout kind="idea">
        <ul className="list-disc pl-5">
          <li><strong>近似算法</strong>（第 09 章）：证明近似比 ρ；</li>
          <li><strong>伪多项式 DP</strong>：如 0/1 背包 O(nC)；</li>
          <li><strong>参数化复杂度</strong>（FPT）：固定参数 k，<M>{"f(k) \\cdot n^c"}</M>；</li>
          <li><strong>启发式 / 元启发式</strong>（第 12 章）：分支限界、模拟退火、遗传；</li>
          <li><strong>特殊结构</strong>：平面图、树宽小等限制下可多项式。</li>
        </ul>
      </Callout>

      <h2>10. P vs NP 的哲学意义</h2>
      <Callout kind="note">
        若 P = NP，所有能快速验证的问题都能快速求解 —— 数学证明可自动发现、密码系统失效、AI 瞬时完成对弈……
        大多数理论学家相信 P ≠ NP，这几乎决定了现代密码学的<em>存在性</em>。
        <p className="mt-2">
          <strong>深入阅读</strong>：<em>Berkeley CS170</em> Ch. 8「NP-complete Problems」—— DPV 对归约做的图示非常清晰；
          <em>Sipser</em> <em>Introduction to the Theory of Computation</em> Ch. 7 是最严谨的教科书。
        </p>
      </Callout>
    </ChapterLayout>
  );
}
