import Link from "next/link";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";

export default function Page() {
  return (
    <article className="prose-doc max-w-none rounded-xl border border-ink-200 bg-white p-7 shadow-card">
      <h1>证明工具箱</h1>
      <p>
        这页是一张&ldquo;地图&rdquo;，告诉你<strong>做不同类型题时该拿哪把锤子</strong>。
        每一节都给出模板 + 经典例子链接。
      </p>

      <h2>1. 循环不变量 (Loop Invariant)</h2>
      <p>证明<strong>迭代算法</strong>正确。三步：<em>初始化 / 保持 / 终止</em>。</p>
      <ul>
        <li>例：<Link href="/chapters/03-divide-conquer/merge-sort">归并排序的 merge</Link>；</li>
        <li>例：<Link href="/chapters/03-divide-conquer/binary-search">二分搜索</Link>。</li>
      </ul>

      <h2>2. 数学归纳法 (Mathematical Induction)</h2>
      <p>证明<strong>递归算法</strong>正确性与复杂度。基础情形 + 归纳步骤。</p>
      <ul>
        <li>例：分治算法正确性 — 见<Link href="/chapters/03-divide-conquer/principles">分治原理</Link>；</li>
        <li>例：Huffman 贪心 —见<Link href="/chapters/05-greedy/huffman">哈夫曼编码</Link>。</li>
      </ul>

      <h2>3. 剪切粘贴论证 (Cut-and-Paste)</h2>
      <p>证明<strong>最优子结构</strong>：若子问题解不最优，可替换使原问题更优 → 矛盾。</p>
      <ul>
        <li>例：<Link href="/chapters/04-dynamic-programming/knapsack">0/1 背包</Link>、<Link href="/chapters/04-dynamic-programming/lcs">LCS</Link>。</li>
      </ul>

      <h2>4. 交换论证 (Exchange Argument)</h2>
      <p>证明<strong>贪心选择性</strong>：把最优解里任意非贪心元素换成贪心选择，不变差。</p>
      <ul>
        <li>例：<Link href="/chapters/05-greedy/activity-selection">活动选择</Link>、<Link href="/chapters/04-dynamic-programming/flowshop">Johnson 不等式</Link>。</li>
      </ul>

      <h2>5. Stays Ahead 论证</h2>
      <p>归纳证贪心解在每步不落后于任何最优解。</p>
      <ul>
        <li>例：<Link href="/chapters/05-greedy/activity-selection">活动选择</Link>。</li>
      </ul>

      <h2>6. 主定理 &amp; 递归树</h2>
      <p>解递推 <M>{"T(n) = aT(n/b) + f(n)"}</M>。见<Link href="/chapters/02-math">数学基础</Link>。</p>

      <h2>7. 势能法 / 摊还分析</h2>
      <p>用 <M>\Phi</M> 函数把偶尔昂贵的操作均摊。见<Link href="/chapters/06-amortized">摊还分析</Link>。</p>

      <h2>8. 期望的线性性 + 指示变量</h2>
      <MB>{"E[X_1 + \\cdots + X_n] = E[X_1] + \\cdots + E[X_n]"}</MB>
      <p>用于<Link href="/chapters/03-divide-conquer/quick-sort">随机快排期望分析</Link>、<Link href="/chapters/07-randomized">随机算法</Link>。</p>

      <h2>9. 集中不等式 (Chernoff / Markov / Chebyshev)</h2>
      <p>证&ldquo;高概率&rdquo;结论。见<Link href="/chapters/07-randomized">随机算法</Link>。</p>

      <h2>10. 归约 (Reduction)</h2>
      <p>证明 NP-hardness：把已知 NPC 问题规约到你要证的。见<Link href="/chapters/08-np-complete">NP 完全</Link>。</p>

      <h2>11. 决策树 (Decision Tree) 下界</h2>
      <p>信息论下界：比较排序 <M>{"\\Omega(n\\log n)"}</M>；k 元查找 <M>{"\\Omega(\\log_k n)"}</M>。</p>

      <h2>12. 线性规划 / 对偶</h2>
      <p>用 LP 松弛证近似比（见<Link href="/chapters/09-approximation">近似算法</Link>），max-flow 对偶 min-cut（见<Link href="/chapters/10-network-flow">网络流</Link>）。</p>

      <Callout kind="note">
        做题先问：&ldquo;这个结论要怎么证？&rdquo; 然后对照本页挑工具。这样会比&ldquo;硬推&rdquo;高效得多。
      </Callout>
    </article>
  );
}
