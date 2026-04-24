import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("01-introduction")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 01 章 · 引言</h1>
      <p>
        本章解决三个根本问题：<strong>什么是算法</strong>、<strong>什么叫算法正确</strong>、
        <strong>怎样比较算法的好坏</strong>。看似朴素，却是后续 11
        章一切分析的根基。我们从第一性原理出发，把整门课要用到的&ldquo;语言&rdquo;定义好。
      </p>

      <h2>1. 什么是算法</h2>
      <p>
        <strong>算法</strong>是一个 <em>有限的、明确的</em> 计算过程，把&ldquo;输入&rdquo;按规则变成&ldquo;输出&rdquo;。用 Knuth 的经典五个特征衡量：
      </p>
      <ul>
        <li><strong>有穷性 (finiteness)</strong>：任意合法输入下必在有限步内停止；</li>
        <li><strong>确定性 (definiteness)</strong>：每一步的含义没有歧义；</li>
        <li><strong>可行性 (effectiveness)</strong>：每一步原则上可人或机器执行；</li>
        <li><strong>输入 (input)</strong>：零个或多个；<strong>输出 (output)</strong>：一个或多个。</li>
      </ul>

      <Callout kind="insight" title="第一性原理：算法 ≠ 程序">
        算法是数学对象，程序是算法在某种语言/机器上的实现。分析算法不依赖某个具体编程语言，
        因此我们要有一个抽象的计算模型 —— <strong>RAM 模型</strong>。
      </Callout>

      <h2>2. RAM 模型 (Random-Access Machine)</h2>
      <p>
        RAM 模型提供一个简洁而接近真实机器的抽象：
      </p>
      <ul>
        <li>有无穷多个寄存器 / 存储单元，每个单元保存一个整数或浮点数；</li>
        <li>基本操作（算术、比较、取址、赋值、条件跳转）各耗 <M>{"O(1)"}</M> 时间；</li>
        <li>数据可 O(1) 随机访问（与磁带模型不同）。</li>
      </ul>
      <p>
        虽然这简化了缓存、位宽等细节，但对&ldquo;渐近复杂度&rdquo;层面的比较已足够。
        这也是 CLRS、MIT 6.046、Stanford CS161 使用的默认模型。
      </p>

      <h2>3. 正确性：循环不变量 (Loop Invariant)</h2>
      <p>
        证明算法正确的标准工具是<strong>循环不变量</strong>，等价于数学归纳法：
      </p>
      <ol>
        <li><strong>初始化</strong>：进入循环前不变量成立；</li>
        <li><strong>保持</strong>：一次迭代开始时成立 ⟹ 迭代结束时仍成立；</li>
        <li><strong>终止</strong>：循环终止时不变量给出我们想要的结论。</li>
      </ol>
      <p>
        以&ldquo;插入排序&rdquo;为例：不变量为&ldquo;<M>A[0..j-1]</M> 包含了原数组前 j 个元素且已排好序&rdquo;。
        终止时 <M>j=n</M>，得整个数组排好序。
      </p>

      <h2>4. 衡量效率：运行时间 vs. 问题规模</h2>
      <p>
        我们关心<strong>渐近增长率</strong>：随着输入规模 <M>n</M> 增大，时间/空间如何增长？
        精确常数不重要（受编译器、硬件、实现影响太大），重要的是&ldquo;阶&rdquo;。例如：
      </p>
      <MB>{"T_1(n) = 100n \\quad \\text{vs.} \\quad T_2(n) = n^2"}</MB>
      <p>
        当 <M>{"n = 10^6"}</M> 时 <M>{"T_1 \\approx 10^8"}</M>（秒级），<M>{"T_2 = 10^{12}"}</M>（小时级）。
        这就是为什么我们总在追 &ldquo;<M>O(n \log n)</M> 不要 <M>{"O(n^2)"}</M>&rdquo;。
      </p>

      <h2>5. 三种复杂度：最坏 / 最好 / 平均</h2>
      <ul>
        <li><strong>最坏情况 (worst-case)</strong>：所有长度 <M>n</M> 输入中运行最慢的用时。最常用 —— 它给出&ldquo;绝不会比这更慢&rdquo;的上界保证。</li>
        <li><strong>最好情况 (best-case)</strong>：几乎不用，容易误导。</li>
        <li><strong>平均情况 (average-case)</strong>：需要输入分布假设；在随机化算法和摊还分析中重要。</li>
      </ul>

      <h2>6. 下界与最优性</h2>
      <p>
        算法分析不仅关心&ldquo;我的算法多快&rdquo;，还关心&ldquo;任何算法最快能多快&rdquo;。后者称为<strong>下界 (lower bound)</strong>。若上界和下界匹配，我们就知道找到了&ldquo;最优&rdquo;算法。
      </p>
      <p>
        最经典的例子：基于比较的排序下界是 <M>{"\\Omega(n \\log n)"}</M>。证明思路是&ldquo;决策树模型&rdquo;：
      </p>
      <MB>{"2^h \\ge n! \\;\\Rightarrow\\; h \\ge \\log(n!) = \\Theta(n \\log n)"}</MB>
      <p>
        所以归并/堆/快排（平均）是渐近最优的基于比较算法。这个&ldquo;信息论下界&rdquo;思想会在第 3、7 章反复出现。
      </p>

      <h2>7. 贯穿全书的五类设计范式</h2>
      <ol>
        <li><strong>分治 (Divide & Conquer)</strong> —— 第 3 章</li>
        <li><strong>动态规划 (Dynamic Programming)</strong> —— 第 4 章</li>
        <li><strong>贪心 (Greedy)</strong> —— 第 5 章</li>
        <li><strong>随机化 (Randomization)</strong> —— 第 7 章</li>
        <li><strong>近似 / 启发 (Approximation, Search)</strong> —— 第 9、12 章</li>
      </ol>
      <p>
        这门课的核心就是训练你看见一个问题，能快速判断&ldquo;适用哪种范式&rdquo;以及&ldquo;为什么适用&rdquo;。
      </p>

      <Callout kind="note">
        补充阅读：<em>CLRS</em> 第 1-2 章；<em>MIT 6.046 Lecture 1</em>「Intro / Insertion / Merge Sort」；
        <em>Stanford CS161 Lec 1</em>「Why Study Algorithms」。
      </Callout>
    </ChapterLayout>
  );
}
