import Link from "next/link";
import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 05 章 · 贪心算法 (Greedy)</h1>

      <p>
        贪心看起来最简单 —— 每一步选&ldquo;当前最优&rdquo;。
        但它是三章中<strong>最容易写错、最容易误用</strong>的：同一类问题，贪心可能最优，也可能天差地远（0/1 背包有反例，分数背包没有）。
        本章目的是让你<strong>能判断贪心是否适用，并会严格证明</strong>。
      </p>

      <Callout kind="insight" title="第一性原理：贪心能工作的两个前提">
        <ol className="list-decimal pl-5">
          <li><strong>最优子结构</strong>：与 DP 相同；</li>
          <li><strong>贪心选择性 (Greedy Choice Property)</strong>：每一步所做的<em>局部最优选择</em>，一定可以扩展为<em>全局最优</em>。</li>
        </ol>
        <p className="mt-1">
          后者是贪心 vs DP 的分水岭：DP 需要&ldquo;往回看&rdquo;比较所有子问题，贪心只需&ldquo;往前冲&rdquo;。
        </p>
      </Callout>

      <h2>1. 证明模板：交换论证 (Exchange Argument)</h2>
      <Callout kind="proof">
        要证明&ldquo;贪心选择不会变差&rdquo;：
        <ol className="list-decimal pl-5 mt-1">
          <li>取任意一个最优解 <M>S^*</M>；</li>
          <li>若 <M>S^*</M> 的第一个元素不是贪心选择要的 <M>g</M>，就用 <M>g</M> 替换它；</li>
          <li>证明替换后新解仍<strong>可行且不差</strong>；</li>
          <li>用数学归纳法把整个解&ldquo;贪心化&rdquo;。</li>
        </ol>
      </Callout>

      <h2>2. 证明模板：&ldquo;贪心不会比最优解提前结束&rdquo; (Stays Ahead)</h2>
      <Callout kind="proof">
        适用于&ldquo;选最多&rdquo;一类问题（如活动选择）。
        归纳证明：在每一步后，<em>贪心解覆盖的资源范围 ≥ 最优解</em>，故贪心最终至少选到一样多。
      </Callout>

      <h2>3. 贪心 vs DP：用一张表区分</h2>
      <table>
        <thead>
          <tr><th></th><th>DP</th><th>贪心</th></tr>
        </thead>
        <tbody>
          <tr><td>选择方式</td><td>考虑所有子问题再决定</td><td>当前步直接定</td></tr>
          <tr><td>回溯</td><td>是（表/记忆化）</td><td>否</td></tr>
          <tr><td>时间</td><td>状态 × 转移</td><td>常常 <M>{"O(n\\log n)"}</M>（排序主导）</td></tr>
          <tr><td>适用</td><td>子问题重叠</td><td>存在贪心选择性</td></tr>
        </tbody>
      </table>

      <h2>4. 何时贪心失效？（必背反例）</h2>
      <ul>
        <li><strong>0/1 背包</strong>：按性价比贪心反例：<M>{"(w,v)=(1,1),(2,3),(2,3)"}</M>，<M>C=3</M>。性价比最高的是 (1,1)，按贪心得 4；最优解 (2,3)+(2,3)=6 不可 ？其实 <M>C=3</M> 装不下两个，最优 4；但若 <M>C=4</M>：贪心拿 (1,1)+(2,3)=4；最优 (2,3)+(2,3)=6；</li>
        <li><strong>硬币找零</strong>：硬币面值 [1, 3, 4]，找 6：贪心 4+1+1=3 枚；最优 3+3=2 枚；</li>
        <li><strong>最长路径</strong>：贪心选最长边无法得最长路径。</li>
      </ul>

      <h2>5. 拟阵 (Matroid)：贪心算法的&ldquo;可用性&rdquo;判据</h2>
      <Callout kind="idea">
        若问题可表述为&ldquo;在拟阵中求最大权独立集&rdquo;，则最简单的贪心（按权降序加元素，能加就加）即最优。
        最小生成树 = &ldquo;图拟阵&rdquo;；任务调度 / Earliest Deadline First = &ldquo;分区拟阵&rdquo;。
        这是 CLRS Ch.16.4 的精华。
      </Callout>

      <h2>6. 本章路线图</h2>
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

      <Callout kind="note">
        <strong>学习路线建议</strong>：先把&ldquo;活动选择&rdquo;看透（stays-ahead 证明）；
        再看&ldquo;Huffman&rdquo;（交换论证 + 归纳）；然后是 MST / Dijkstra；
        最后读&ldquo;交换论证与反例陷阱&rdquo;做避坑总结。
        <p className="mt-2">
          <strong>配合阅读</strong>：
        </p>
        <ul className="list-disc pl-5">
          <li><em>Berkeley CS170</em> Ch. 5「Greedy Algorithms」：Huffman 与 Kruskal 的剪切-粘贴式证明非常清爽；</li>
          <li><em>Kleinberg-Tardos</em> Ch. 4：&ldquo;Exchange argument&rdquo; 范式的教科书级阐释，强烈推荐；</li>
          <li><em>CLRS</em> Ch. 16（含拟阵 16.4）；</li>
          <li><em>Stanford CS161</em> Lec 8-10。</li>
        </ul>
      </Callout>
    </ChapterLayout>
  );
}
