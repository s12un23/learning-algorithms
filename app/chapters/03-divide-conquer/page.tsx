import Link from "next/link";
import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 03 章 · 分治 (Divide & Conquer)</h1>

      <p className="text-ink-600">
        整个算法设计领域里，分治是最古老也是最锋利的工具：从公元前的欧几里得算法、到 1960 年代的 Karatsuba
        乘法、再到今天机器学习里的 FFT——
        它反复提醒我们：<strong>把一个大问题切成彼此独立的子问题，递归解决再合并</strong>。
      </p>

      <Callout kind="insight" title="第一性原理：为什么要&ldquo;分&rdquo;？">
        若一次完成全部工作需 <M>{"\\Theta(n^2)"}</M>，而把它切成两个一半的子问题需 <M>{"2 \\cdot (n/2)^2 = n^2/2"}</M>，
        再加上 O(n) 合并 —— 单次&ldquo;切割&rdquo;似乎只省一半常数。关键的杠杆是<strong>递归</strong>：每切一次都省一半，
        而树高只有 <M>{"\\log n"}</M> 层。很多时候这足以把 <M>{"n^2"}</M> 压到 <M>{"n \\log n"}</M>，甚至更低。
      </Callout>

      <h2>1. 三步范式</h2>
      <ol>
        <li><strong>Divide</strong>：将原问题分解为若干规模更小、结构相同的子问题；</li>
        <li><strong>Conquer</strong>：若子问题足够小，直接求解；否则递归求解；</li>
        <li><strong>Combine</strong>：把子问题的解合并为原问题的解。</li>
      </ol>
      <p>
        由此得到标准递推：
      </p>
      <MB>{"T(n) = a\\,T(n/b) + D(n) + C(n)"}</MB>
      <p>
        其中 <M>a</M> 是子问题个数，<M>b</M> 是规模缩小比例，<M>D(n)</M> 是划分代价，<M>C(n)</M> 是合并代价。
        分析分治算法 = 解这个递推。第 2 章介绍的<Link href="/chapters/02-math">主定理</Link>是标配钥匙。
      </p>

      <h2>2. 分治能奏效的两大前提</h2>
      <ul>
        <li><strong>子问题独立</strong>（与 DP 的最大区别）：彼此之间没有重叠信息需要共享；</li>
        <li><strong>划分 + 合并的代价不能压倒分解收益</strong>：若 <M>D(n)+C(n)</M> 已经是 <M>{"\\Theta(n^2)"}</M>，再分也无济于事。</li>
      </ul>

      <h2>3. &ldquo;平衡&rdquo;思想</h2>
      <Callout kind="idea" title="为什么总要切一半？">
        同样是&ldquo;少一个&rdquo;式的分治，冒泡排序 <M>{"T(n)=T(n-1)+n = \\Theta(n^2)"}</M>；而归并 <M>{"T(n)=2T(n/2)+n = \\Theta(n\\log n)"}</M>。
        这就是<strong>平衡</strong>的力量：让两边规模相近，是使递归树&ldquo;矮&rdquo;的关键。
      </Callout>

      <h2>4. 本章节路线图</h2>
      <p>我们把分治分成四类问题来讲：</p>
      <table>
        <thead>
          <tr><th>类别</th><th>例子</th><th>难点</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>排序 / 选择</strong></td><td>归并、快排、堆排、第 k 小</td><td>合并、划分策略</td></tr>
          <tr><td><strong>搜索</strong></td><td>折半搜索、双数组中位数</td><td>决策树下界</td></tr>
          <tr><td><strong>数值计算</strong></td><td>大整数乘法、Strassen、FFT</td><td>代数恒等式减少乘法次数</td></tr>
          <tr><td><strong>几何</strong></td><td>最近点对、凸包</td><td>跨边界合并需巧妙处理</td></tr>
        </tbody>
      </table>

      <h2>5. 子主题清单</h2>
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

      <h2>6. 一个贯穿全章的&ldquo;心法&rdquo;</h2>
      <Callout kind="insight" title="三连问">
        看见一个问题时，问自己：
        <ol className="list-decimal pl-5 mt-1">
          <li><strong>能不能切？</strong>存在自然的&ldquo;切分轴&rdquo;吗（中位、空间划分、规模 n/2）？</li>
          <li><strong>切完能独立解吗？</strong>两边的解是否足以（可能加一点&ldquo;边界处理&rdquo;）重建原问题？</li>
          <li><strong>合并的代价</strong>是 <M>o(n^2)</M> 吗？不然就不值得分治。</li>
        </ol>
      </Callout>

      <Callout kind="note">
        <strong>课程与教材推荐（按深度排序）</strong>：
        <ul className="list-disc pl-5 mt-1">
          <li><em>Berkeley CS170</em> Ch. 2「Divide-and-Conquer Algorithms」：Karatsuba、Strassen、FFT 的讲法与本页高度一致，Dasgupta-Papadimitriou-Vazirani (DPV) 教材免费开源；</li>
          <li><em>MIT 6.046</em> Lecture 3-4「Convex Hull, Median Finding」；</li>
          <li><em>Stanford CS161</em> Lec 2「The Master Method」；</li>
          <li><em>CLRS</em> Ch. 4 递推式求解。</li>
        </ul>
      </Callout>
    </ChapterLayout>
  );
}
