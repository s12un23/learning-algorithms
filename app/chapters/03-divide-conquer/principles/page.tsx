import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { Code } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="principles">
      <h1>分治原理与递归方程</h1>

      <p>
        不急着看代码。<strong>分治的威力只在于递推方程里那几个参数</strong>。
        学会把一个算法&ldquo;翻译&rdquo;成递推，再看懂主定理告诉你的是什么，就能一眼看穿绝大多数分治算法为什么是那个复杂度。
      </p>

      <h2>1. 从朴素到分治：一次&ldquo;降阶&rdquo;实验</h2>
      <p>
        考虑一个简单任务：对长度 <M>n</M> 的数组求最大值。最直接的做法：
      </p>
      <Code lang="python">{`def max_linear(a):
    best = a[0]
    for x in a[1:]:
        if x > best: best = x
    return best
`}</Code>
      <p>时间 <M>T(n) = n - 1</M>。现在用分治：</p>
      <Code lang="python">{`def max_dc(a, lo, hi):
    if lo == hi: return a[lo]
    mid = (lo + hi) // 2
    left = max_dc(a, lo, mid)
    right = max_dc(a, mid + 1, hi)
    return left if left > right else right
`}</Code>
      <p>递推：<M>{"T(n) = 2T(n/2) + 1 = \\Theta(n)"}</M>，复杂度<strong>一样</strong>！所以并不是&ldquo;分治一定快&rdquo;；真正省出来的是：</p>
      <ul>
        <li><strong>通过代数恒等式减少子问题</strong>（Karatsuba、Strassen）；</li>
        <li><strong>通过几何 / 排序把合并变快</strong>（归并、最近点对）；</li>
        <li><strong>通过丢弃一半</strong>（二分搜索，实际是 <M>{"T(n)=T(n/2)+1"}</M>）。</li>
      </ul>

      <h2>2. 标准递推式</h2>
      <Callout kind="insight" title="三位一体">
        <MB>{"T(n) = a\\,T(n/b) + \\underbrace{D(n)}_{\\text{划分}} + \\underbrace{C(n)}_{\\text{合并}}"}</MB>
        分治设计的关键，其实就是<strong>挑 <M>{"(a, b)"}</M> 以及压住 <M>{"D+C"}</M></strong>。
      </Callout>

      <h2>3. 主定理的几何解释</h2>
      <p>
        令 <M>{"\\alpha = \\log_b a"}</M>。递归树共 <M>{"\\log_b n"}</M> 层，第 <M>i</M> 层有 <M>{"a^i"}</M> 个节点，每个子问题规模 <M>{"n/b^i"}</M>。
        若合并代价是 <M>{"f(n) = n^d"}</M>：
      </p>
      <ul>
        <li><strong>情形 1</strong> <M>{"d < \\alpha"}</M>：代价被&ldquo;叶子层&rdquo;主导，<M>{"T = \\Theta(n^\\alpha)"}</M>；</li>
        <li><strong>情形 2</strong> <M>{"d = \\alpha"}</M>：每层代价相同，加上 log 因子，<M>{"T = \\Theta(n^\\alpha \\log n)"}</M>；</li>
        <li><strong>情形 3</strong> <M>{"d > \\alpha"}</M>：代价被&ldquo;根节点&rdquo;主导，<M>{"T = \\Theta(n^d)"}</M>。</li>
      </ul>

      <h2>4. 分治必问的四个问题</h2>
      <ol>
        <li><strong>子问题是什么？</strong>它们应与原问题<em>同构</em>，只是规模变小。</li>
        <li><strong>如何划分？</strong>最常见是按下标中位 / 空间中位 / 值的中位。</li>
        <li><strong>如何合并？</strong>合并是灵魂。归并的&ldquo;双指针合并&rdquo;、最近点对的&ldquo;条带扫描&rdquo;、FFT 的&ldquo;蝴蝶&rdquo;都是教科书级巧思。</li>
        <li><strong>边界条件 (base case)</strong>：一定要给出递归停下来的最小规模。</li>
      </ol>

      <h2>5. 正确性：数学归纳法</h2>
      <p>
        分治算法的正确性证明几乎总是这个模板：
      </p>
      <Callout kind="proof" title="归纳模板">
        <p>设 <M>P(n)</M> = &ldquo;算法 <M>A</M> 对规模 <M>n</M> 的任意输入返回正确结果&rdquo;。</p>
        <ol>
          <li><strong>基础</strong>：最小规模（例如 <M>n=1</M>）平凡正确；</li>
          <li><strong>归纳</strong>：假设对所有 <M>{"k < n"}</M> 的 <M>P(k)</M> 成立，证 <M>P(n)</M>：
            <ul>
              <li>递归结果按归纳假设正确；</li>
              <li>合并步骤把正确子解合成正确全解。</li>
            </ul>
          </li>
        </ol>
      </Callout>

      <h2>6. 空间复杂度：递归栈不是免费的</h2>
      <p>
        递归分治的空间复杂度 = 栈深 × 每层辅助空间。一般<strong>栈深 = 递归树高度</strong>：
      </p>
      <ul>
        <li>归并：栈深 <M>{"\\log n"}</M>，但合并辅助数组额外占 <M>n</M>，总空间 <M>O(n)</M>；</li>
        <li>快排：随机/平均栈深 <M>{"\\log n"}</M>，最坏 <M>n</M>（已排序且总选第一个为 pivot）；</li>
        <li>二分搜索：尾递归可转循环，空间 <M>O(1)</M>。</li>
      </ul>

      <h2>7. 设计 checklist</h2>
      <Callout kind="idea">
        <ul className="list-disc pl-5">
          <li>子问题<strong>独立</strong>吗？有重叠 → 考虑 DP（第 4 章）；</li>
          <li>能让两边<strong>规模接近</strong>吗？越平衡越快；</li>
          <li><strong>合并阶段</strong>能压到 <M>{"o(n^{\\log_b a})"}</M> 吗？否则主定理情形 3 接管；</li>
          <li>基准情形是否会<strong>无限递归</strong>？比如最近点对 base case 必须取 <M>n \le 3</M>，否则&ldquo;画垂线&rdquo;无效。</li>
        </ul>
      </Callout>
    </ChapterLayout>
  );
}
