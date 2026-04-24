import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { Code } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("02-math")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 02 章 · 数学基础</h1>
      <p>
        想严格分析算法，需要几样基本工具：<strong>渐近记号</strong>、<strong>求和公式</strong>、
        <strong>递归方程求解</strong>。这章是支撑后续分析的脚手架。
      </p>

      <h2>1. 渐近记号五兄弟</h2>
      <p>都是用来描述函数增长率，对照英文可以记得更准：</p>
      <table>
        <thead><tr><th>记号</th><th>含义</th><th>直觉</th></tr></thead>
        <tbody>
          <tr><td><M>O(g)</M></td><td>存在 <M>{"c,n_0"}</M> 使 <M>{"0 \\le f(n) \\le c\\,g(n), \\forall n \\ge n_0"}</M></td><td>上界（不坏于）</td></tr>
          <tr><td><M>{"\\Omega(g)"}</M></td><td>存在 <M>{"c,n_0"}</M> 使 <M>{"0 \\le c\\,g(n) \\le f(n)"}</M></td><td>下界（不好于）</td></tr>
          <tr><td><M>{"\\Theta(g)"}</M></td><td>上下都有：<M>{"c_1 g \\le f \\le c_2 g"}</M></td><td>紧贴</td></tr>
          <tr><td><M>o(g)</M></td><td><M>{"\\lim f/g = 0"}</M></td><td>严格更小</td></tr>
          <tr><td><M>{"\\omega(g)"}</M></td><td><M>{"\\lim f/g = \\infty"}</M></td><td>严格更大</td></tr>
        </tbody>
      </table>

      <Callout kind="idea" title="记忆技巧">
        <M>O</M>：大 <em>O</em>，是 upper bound（大上帝）；<M>\Omega</M> 是 lower bound；
        <M>\Theta</M> 是两端夹紧。小 o / 小 ω 是&ldquo;严格不等&rdquo;版，用得少但 CLRS 会用来说&ldquo;非紧上界&rdquo;。
      </Callout>

      <h2>2. 常用函数的&ldquo;阶&rdquo;记忆</h2>
      <MB>{"1 \\prec \\log\\log n \\prec \\log n \\prec \\log^k n \\prec \\sqrt n \\prec n \\prec n\\log n \\prec n^2 \\prec n^3 \\prec 2^n \\prec n! \\prec n^n"}</MB>
      <ul>
        <li><strong>多项式 vs. 指数</strong>：对任意常数 <M>k</M>，有 <M>{"n^k = o(2^n)"}</M>；</li>
        <li><strong>对数 vs. 多项式</strong>：<M>{"\\log^k n = o(n^\\varepsilon)"}</M>（洛必达秒杀）；</li>
        <li><strong>Stirling</strong>：<M>{"\\log(n!) = \\Theta(n \\log n)"}</M>；</li>
        <li><strong>调和级数</strong>：<M>{"H_n = \\sum_{i=1}^n 1/i = \\Theta(\\log n)"}</M>。</li>
      </ul>

      <h2>3. 求和与积分</h2>
      <p>算法分析中最高频的几类求和：</p>
      <MB>{"\\sum_{i=1}^n i = \\tfrac{n(n+1)}{2} = \\Theta(n^2)"}</MB>
      <MB>{"\\sum_{i=1}^n i^2 = \\tfrac{n(n+1)(2n+1)}{6} = \\Theta(n^3)"}</MB>
      <MB>{"\\sum_{i=0}^{n-1} r^i = \\frac{r^n - 1}{r - 1} \\;(r \\ne 1)"}</MB>
      <Callout kind="note" title="积分近似求和">
        若 <M>{"f"}</M> 单增，<M>{"\\int_{m-1}^n f(x)\\,dx \\le \\sum_{k=m}^n f(k) \\le \\int_m^{n+1} f(x)\\,dx"}</M>。
        譬如 <M>{"\\sum_{k=1}^n \\ln k \\approx \\int_1^n \\ln x\\,dx = n\\ln n - n"}</M>，再得 Stirling。
      </Callout>

      <h2>4. 递归方程求解三板斧</h2>

      <h3>4.1 代换法 (Substitution)</h3>
      <p>
        先猜答案，再用归纳法证明。适合已有大致直觉的递推。例如解 <M>{"T(n) = 2T(\\lfloor n/2\\rfloor) + n"}</M>：猜 <M>{"T(n) = O(n\\log n)"}</M>，归纳假设
      </p>
      <MB>{"T(n/2) \\le c(n/2)\\log(n/2) = \\tfrac{cn}{2}\\log n - \\tfrac{cn}{2}"}</MB>
      <p>代入：</p>
      <MB>{"T(n) \\le 2\\cdot\\tfrac{cn}{2}\\log n - cn + n = cn\\log n + (1-c)n \\le cn\\log n"}</MB>
      <p>只要 <M>c \ge 1</M>，完成归纳。</p>

      <h3>4.2 递归树法 (Recursion Tree)</h3>
      <p>把递归展成一棵树，分别求每一层的总代价、层数，再相加。以 <M>{"T(n) = 3T(n/4) + n^2"}</M> 为例：</p>
      <ul>
        <li>树的第 <M>i</M> 层有 <M>{"3^i"}</M> 个子问题，每个规模 <M>{"n/4^i"}</M>；</li>
        <li>每层代价 <M>{"3^i \\cdot (n/4^i)^2 = (3/16)^i n^2"}</M>；</li>
        <li>层数 <M>{"\\log_4 n"}</M>，按等比求和收敛到 <M>{"\\Theta(n^2)"}</M>。</li>
      </ul>

      <h3>4.3 主定理 (Master Theorem)</h3>
      <Callout kind="insight" title="主定理（CLRS 版）">
        设 <M>{"T(n) = aT(n/b) + f(n)"}</M>，其中 <M>a \ge 1, b &gt; 1</M>。令
        <M>{"n^{\\log_b a}"}</M> 为&ldquo;watershed function&rdquo;。比较 <M>f(n)</M> 与它：
        <ul className="mt-2 list-disc pl-5">
          <li>若 <M>{"f(n) = O(n^{\\log_b a - \\varepsilon})"}</M>，则 <M>{"T(n) = \\Theta(n^{\\log_b a})"}</M>；</li>
          <li>若 <M>{"f(n) = \\Theta(n^{\\log_b a})"}</M>，则 <M>{"T(n) = \\Theta(n^{\\log_b a} \\log n)"}</M>；</li>
          <li>若 <M>{"f(n) = \\Omega(n^{\\log_b a + \\varepsilon})"}</M> 且满足正则条件，则 <M>{"T(n) = \\Theta(f(n))"}</M>。</li>
        </ul>
      </Callout>
      <p>快速套用：</p>
      <table>
        <thead><tr><th>递推</th><th><M>{"n^{\\log_b a}"}</M></th><th>比较</th><th>结论</th></tr></thead>
        <tbody>
          <tr><td>归并 <M>{"T(n)=2T(n/2)+n"}</M></td><td><M>{"n^1"}</M></td><td>情形 2</td><td><M>{"\\Theta(n\\log n)"}</M></td></tr>
          <tr><td>Karatsuba <M>{"3T(n/2)+n"}</M></td><td><M>{"n^{\\log_2 3} \\approx n^{1.585}"}</M></td><td>情形 1</td><td><M>{"\\Theta(n^{\\log_2 3})"}</M></td></tr>
          <tr><td>Strassen <M>{"7T(n/2)+n^2"}</M></td><td><M>{"n^{\\log_2 7} \\approx n^{2.807}"}</M></td><td>情形 1</td><td><M>{"\\Theta(n^{\\log_2 7})"}</M></td></tr>
          <tr><td>选择 <M>{"T(n/5)+T(7n/10)+n"}</M></td><td>不匹配主定理形式</td><td colSpan={2}>需用替换法：<M>\Theta(n)</M></td></tr>
        </tbody>
      </table>

      <Callout kind="warn" title="主定理不是万能的">
        形如 <M>{"T(n)=T(n-1)+n"}</M>（加法递推）或 <M>{"T(n)=T(\\sqrt n)+1"}</M> 等不符合 <M>{"aT(n/b)+f"}</M> 结构，主定理失效。
        此时用递归树或代换法。更强的 Akra-Bazzi 定理可处理 <M>{"T(n)=\\sum a_i T(b_i n)+f"}</M>，但非本课重点。
      </Callout>

      <h2>5. 概率复习（为第 7 章预热）</h2>
      <ul>
        <li><strong>期望的线性性</strong>：<M>{"E[X+Y] = E[X] + E[Y]"}</M>，不管独立与否；</li>
        <li><strong>指示随机变量</strong>：<M>{"X_A = 1"}</M> 若事件 <M>A</M> 发生，<M>{"E[X_A]=P(A)"}</M>；</li>
        <li><strong>Markov 不等式</strong>：<M>{"P(X \\ge a) \\le E[X]/a"}</M>；</li>
        <li><strong>几何分布</strong>：抛一枚正面概率 <M>p</M> 的硬币，直到第一次正面的次数 <M>{"E=1/p"}</M>。</li>
      </ul>

      <h2>6. 小试牛刀</h2>
      <Code lang="python" title="用主定理判断复杂度">{`def master(a, b, f_deg):
    """给定 T(n)=aT(n/b)+n^f_deg，返回时间复杂度。"""
    import math
    c = math.log(a, b)  # n^{log_b a}
    if f_deg < c:
        return f"Θ(n^{c:.3f})"
    elif abs(f_deg - c) < 1e-9:
        return f"Θ(n^{c:.3f} log n)"
    else:
        return f"Θ(n^{f_deg})"

print(master(2, 2, 1))   # 归并排序
print(master(3, 2, 1))   # Karatsuba
print(master(7, 2, 2))   # Strassen
print(master(9, 3, 1))   # 对比：9 子问题 / 三分
`}</Code>

      <Callout kind="note">
        推荐配合阅读：<em>Berkeley CS170</em> Ch. 0「Prologue」+ Ch. 2 的递推小节；<em>CLRS</em> Ch. 3-4；
        <em>MIT 6.046</em> Lecture 2 的引入推导。DPV 第 0 章把&ldquo;为什么需要渐近记号&rdquo;讲得最直白。
      </Callout>
    </ChapterLayout>
  );
}
