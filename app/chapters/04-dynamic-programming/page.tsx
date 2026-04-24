import Link from "next/link";
import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 04 章 · 动态规划 (Dynamic Programming)</h1>

      <p>
        动态规划是算法课最难&ldquo;教&rdquo;的一章 —— 不是因为技巧多，而是它要求一种<strong>&ldquo;看问题的眼睛&rdquo;</strong>。
        一旦你练就了它，会发现很多看似完全不同的问题（LCS、背包、编辑距离、矩阵连乘、最短路）背后是同一个套路。
      </p>

      <Callout kind="insight" title="第一性原理：DP 的本质是什么？">
        <p>
          <strong>DP = 带记忆化的递归 = 按拓扑序求解的最优化问题。</strong>
        </p>
        <p className="mt-2">
          所有 DP 问题本质都在求一个&ldquo;子问题图&rdquo;（DAG）上某点的值。递推方程 = 图中的边权/转移；
          自底向上 = 拓扑序求解；记忆化 = 按需 DFS 缓存。
        </p>
      </Callout>

      <h2>1. 两个必要条件</h2>
      <ul>
        <li><strong>最优子结构 (Optimal Substructure)</strong>：原问题最优解包含子问题的最优解。允许<em>剪切粘贴</em>论证：若子问题解不最优，替换它会让原问题更优，矛盾。</li>
        <li><strong>重叠子问题 (Overlapping Subproblems)</strong>：递归中同一子问题被重复调用。与分治的&ldquo;子问题独立&rdquo;形成鲜明对比。</li>
      </ul>

      <h2>2. DP 与分治的区别（一张表说清）</h2>
      <table>
        <thead>
          <tr><th></th><th>分治</th><th>动态规划</th></tr>
        </thead>
        <tbody>
          <tr><td>子问题</td><td>互相<strong>独立</strong></td><td>可以<strong>重叠共享</strong></td></tr>
          <tr><td>重复计算</td><td>无</td><td>有 → 需记忆化</td></tr>
          <tr><td>典型复杂度</td><td><M>{"n\\log n"}</M></td><td>状态数 × 每状态转移</td></tr>
          <tr><td>代表问题</td><td>归并排序</td><td>LCS、背包</td></tr>
        </tbody>
      </table>

      <h2>2. DP 设计五问</h2>
      <Callout kind="idea" title="遇到问题先问自己">
        <ol className="list-decimal pl-5">
          <li><strong>状态是什么？</strong>—— 一个元组，足以描述&ldquo;到了哪一步、手上有什么&rdquo;；</li>
          <li><strong>状态怎么转移？</strong>—— 枚举上一步的所有可能，取最优；</li>
          <li><strong>初始与边界？</strong>—— 最小规模的显式答案；</li>
          <li><strong>求什么？</strong>—— 哪个状态（或状态聚合）是最终答案；</li>
          <li><strong>怎么遍历？</strong>—— 在 DAG 上保证依赖先被计算（通常是按某个维度递增）。</li>
        </ol>
      </Callout>

      <h2>3. 两种实现</h2>
      <ul>
        <li><strong>自底向上 (tabulation)</strong>：按拓扑序循环。代码直接、空间可压缩；</li>
        <li><strong>记忆化递归 (memoization)</strong>：按需解，懒加载；适合稀疏状态图或不易确定遍历序的情形。</li>
      </ul>

      <h2>4. 复杂度公式</h2>
      <MB>{"T(\\text{DP}) = |\\text{状态空间}| \\times \\text{每状态转移代价}"}</MB>
      <p>优化 DP 就三条路：压状态、压转移、压遍历。</p>

      <h2>5. 本章路线图</h2>
      <div className="not-prose grid gap-3 md:grid-cols-2">
        {chapter.topics!.map((t) => (
          <Link
            key={t.slug}
            href={`/chapters/${chapter.slug}/${t.slug}`}
            className="block rounded-lg border border-ink-200 bg-white p-4 hover:border-brand-300 hover:shadow-card transition"
          >
            <div className="font-semibold text-ink-900">{t.title}</div>
            <div className="text-sm text-ink-500 mt-1">{t.brief}</div>
          </Link>
        ))}
      </div>

      <h2>6. DP 思维小闭环</h2>
      <Callout kind="insight">
        做完每道 DP 题问自己：
        <ol className="list-decimal pl-5 mt-1">
          <li><strong>能降维吗？</strong>滚动数组、前缀和、单调队列；</li>
          <li><strong>能贪心吗？</strong>满足贪心选择性则可降到 <M>{"O(n\\log n)"}</M>（活动选择、Johnson 不等式）；</li>
          <li><strong>能分治吗？</strong>CDQ 分治 / 决策单调性；</li>
          <li><strong>结构上有对称性吗？</strong>如区间问题可按长度递增。</li>
        </ol>
      </Callout>

      <Callout kind="note">
        <strong>课程与教材推荐</strong>：
        <ul className="list-disc pl-5 mt-1">
          <li><em>Berkeley CS170</em> Ch. 6「Dynamic Programming」：DPV 对 LIS / LCS / 背包 / 矩阵连乘给出的极简明讲法，英文阅读推荐首选；</li>
          <li><em>MIT 6.006</em> Lec 19-22 的&ldquo;5 easy steps&rdquo; DP 模板，与本章&ldquo;五步法&rdquo;一脉相承；</li>
          <li><em>Stanford CS161</em> Lec 11-13；</li>
          <li><em>CLRS</em> Ch. 15；<em>Kleinberg-Tardos</em> Ch. 6（从最短路径的&ldquo;Bellman-Ford 视角&rdquo;切入 DP，对数学化更友好）。</li>
        </ul>
      </Callout>
    </ChapterLayout>
  );
}
