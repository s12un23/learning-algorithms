import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="patterns">
      <h1>DP 思维模板：从&ldquo;看见题目&rdquo;到&ldquo;写出转移&rdquo;</h1>

      <p>
        本页把之前零散的经验<strong>结构化成可复用的模板</strong>。做 DP 题时，从&ldquo;不知所措&rdquo;到&ldquo;能写出来&rdquo;之间缺的，就是下面这张&ldquo;诊断表&rdquo;。
      </p>

      <h2>1. 关键词映射表</h2>
      <table>
        <thead><tr><th>题目关键词</th><th>常见状态形式</th><th>转移要点</th></tr></thead>
        <tbody>
          <tr><td>&ldquo;最长 / 最大 / 最小&rdquo;</td><td><M>{"f(i)"}</M> 或 <M>{"f(i, j)"}</M></td><td>max / min 聚合</td></tr>
          <tr><td>&ldquo;方案数&rdquo;</td><td>同上</td><td>+ 取 sum</td></tr>
          <tr><td>&ldquo;存在性&rdquo;</td><td>bool DP</td><td>or</td></tr>
          <tr><td>&ldquo;两个序列 / 字符串&rdquo;</td><td><M>{"f(i, j)"}</M></td><td>看最后字符是否匹配</td></tr>
          <tr><td>&ldquo;选 k 个&rdquo;</td><td><M>{"f(i, k)"}</M></td><td>选 / 不选</td></tr>
          <tr><td>&ldquo;区间 / 括号 / 切割&rdquo;</td><td><M>{"f(l, r)"}</M></td><td>枚举断点 k</td></tr>
          <tr><td>&ldquo;树 / 根到叶&rdquo;</td><td><M>{"f(v, \\text{state})"}</M></td><td>DFS 合并子树</td></tr>
          <tr><td>&ldquo;n ≤ 20&rdquo; / &ldquo;集合&rdquo;</td><td><M>{"f(\\text{mask}, \\cdot)"}</M></td><td>状压枚举子集</td></tr>
          <tr><td>&ldquo;容量 / 重量&rdquo;</td><td><M>{"f(i, c)"}</M></td><td>0/1 vs 完全 背包</td></tr>
          <tr><td>&ldquo;≤ N 的计数&rdquo;</td><td>数位 DP</td><td>pos + tight + extra</td></tr>
        </tbody>
      </table>

      <h2>2. 五步法（再严谨一版）</h2>
      <ol>
        <li><strong>Identify the subproblem</strong>：子问题的&ldquo;输入&rdquo;就是状态的维度。
          常见&ldquo;前缀 / 后缀 / 区间 / 子集 / 子树&rdquo;。</li>
        <li><strong>Guess the last step</strong>：写成&ldquo;到达这个子问题的最后一步可能有几种&rdquo;。</li>
        <li><strong>Write recurrence</strong>：每种 guess 对应一个前驱状态 + 一个 cost；取 min/max/sum。</li>
        <li><strong>Order</strong>：确定拓扑序，使得转移时<em>依赖已被计算</em>。</li>
        <li><strong>Answer</strong>：原问题对应哪个状态。</li>
      </ol>

      <h2>3. 正确性证明的三件事</h2>
      <Callout kind="proof">
        <ol className="list-decimal pl-5">
          <li><strong>最优子结构</strong>：用剪切粘贴法；</li>
          <li><strong>完备性</strong>：最后一步 guess 枚举覆盖所有可能；</li>
          <li><strong>依赖不循环</strong>：拓扑序合法。</li>
        </ol>
      </Callout>

      <h2>4. 复杂度分析模板</h2>
      <MB>{"T = |\\text{状态}| \\times |\\text{每状态的转移选项}|"}</MB>
      <p>
        如 LCS：状态 <M>{"O(mn)"}</M>、每状态 <M>O(1)</M>；矩阵连乘：状态 <M>{"O(n^2)"}</M>、每状态 <M>O(n)</M>。
      </p>

      <h2>5. 降维与降次</h2>
      <Callout kind="idea">
        <ul className="list-disc pl-5">
          <li><strong>只看当前 / 前一层</strong> → 滚动数组；</li>
          <li><strong>区间求和</strong> → 前缀和；</li>
          <li><strong>区间最值</strong> → 单调队列；</li>
          <li><strong>二次函数 + 决策单调</strong> → 斜率优化 / Knuth 优化。</li>
        </ul>
      </Callout>

      <h2>6. 调试 DP 的一套流程</h2>
      <ol>
        <li>先用 <strong>小输入</strong>（n ≤ 5）手算 + 程序对比；</li>
        <li>再用 <strong>暴力</strong>（递归 / 枚举）对比；</li>
        <li>打印 DP 表，肉眼查错；</li>
        <li>检查边界：i=0, j=0, empty string, C=0；</li>
        <li>检查更新顺序（0/1 背包倒序）；</li>
        <li>对拍（random test）。</li>
      </ol>

      <h2>7. DP 与其它范式的关系</h2>
      <Callout kind="insight">
        <ul className="list-disc pl-5">
          <li><strong>DP ↔ 图最短路</strong>：DP 在 DAG，Dijkstra 在一般图；</li>
          <li><strong>DP ↔ 贪心</strong>：若存在相邻交换论证，DP 可退化为贪心（Johnson）；</li>
          <li><strong>DP ↔ 近似</strong>：伪多项式 DP + 舍入 = FPTAS；</li>
          <li><strong>DP ↔ 记忆化搜索</strong>：实现不同，本质相同。</li>
        </ul>
      </Callout>

      <h2>8. 值得手敲十遍的题目</h2>
      <ol>
        <li>爬楼梯、斐波那契（最基础）；</li>
        <li>最大子数组和（Kadane）；</li>
        <li>最长回文子串 / 子序列；</li>
        <li>最长公共子序列；</li>
        <li>编辑距离；</li>
        <li>0/1 背包 + 完全背包；</li>
        <li>最长递增子序列 (n²) + (n log n)；</li>
        <li>矩阵连乘；</li>
        <li>抛硬币 n 次恰好 k 次正面的概率；</li>
        <li>TSP 状压。</li>
      </ol>
      <p>把这十道题吃透，80% 的 DP 题你都能找到同构体。</p>
    </ChapterLayout>
  );
}
