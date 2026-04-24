import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="matrix-chain">
      <h1>矩阵连乘 · Matrix Chain Multiplication</h1>

      <p>
        <strong>区间 DP 的模板题</strong>。矩阵乘法满足结合律，<M>{"(AB)C = A(BC)"}</M>，但不同结合方式所用<strong>标量乘法次数</strong>差异巨大。
      </p>

      <h2>1. 问题</h2>
      <p>
        <M>n</M> 个矩阵 <M>{"M_1 M_2 \\cdots M_n"}</M>，其中 <M>M_i</M> 维度为 <M>{"p_{i-1} \\times p_i"}</M>。
        求加括号方案使总标量乘法次数最少。
      </p>
      <p>例：<M>10\times 100</M> · <M>100\times 5</M> · <M>5\times 50</M>：</p>
      <ul>
        <li><M>{"(M_1 M_2) M_3"}</M>：<M>{"10\\cdot 100\\cdot 5 + 10\\cdot 5\\cdot 50 = 5000+2500 = 7500"}</M></li>
        <li><M>{"M_1(M_2 M_3)"}</M>：<M>{"100\\cdot 5\\cdot 50 + 10\\cdot 100\\cdot 50 = 25000+50000=75000"}</M></li>
      </ul>

      <h2>2. 直接枚举 vs. DP</h2>
      <p>
        加括号方案数是 Catalan 数 <M>{"C_{n-1}"}</M>，爆炸级。但子问题独立：<M>{"(M_i \\cdots M_k)(M_{k+1}\\cdots M_j)"}</M>
        的最优代价只需各自最优，故最优子结构成立；且任意区间 <M>{"(i,j)"}</M> 被不同断点多次需要 —— 重叠子问题。
      </p>

      <h2>3. 状态与转移</h2>
      <p>令 <M>{"m[i][j]"}</M> = 计算 <M>{"M_i\\cdots M_j"}</M> 的最少乘法次数：</p>
      <MB>{"m[i][j] = \\begin{cases} 0 & i=j \\\\ \\min\\limits_{i \\le k < j}\\{m[i][k] + m[k+1][j] + p_{i-1} p_k p_j\\} & i < j \\end{cases}"}</MB>

      <Callout kind="idea" title="遍历顺序">
        注意依赖结构：<M>{"m[i][j]"}</M> 依赖更短区间。所以<strong>按区间长度从小到大</strong>填表。
      </Callout>

      <h2>4. 代码 + 方案还原</h2>
      <DualCode
        title="Matrix Chain"
        python={`def matrix_chain(p):
    n = len(p) - 1
    m = [[0]*(n+1) for _ in range(n+1)]
    s = [[0]*(n+1) for _ in range(n+1)]
    for length in range(2, n+1):     # 区间长度
        for i in range(1, n - length + 2):
            j = i + length - 1
            m[i][j] = 10**18
            for k in range(i, j):
                q = m[i][k] + m[k+1][j] + p[i-1]*p[k]*p[j]
                if q < m[i][j]:
                    m[i][j] = q
                    s[i][j] = k
    return m, s

def print_parens(s, i, j):
    if i == j: return f"M{i}"
    return f"({print_parens(s, i, s[i][j])}{print_parens(s, s[i][j]+1, j)})"

p = [30, 35, 15, 5, 10, 20, 25]
m, s = matrix_chain(p)
print(m[1][6])              # 15125
print(print_parens(s, 1, 6))# ((M1(M2 M3))((M4 M5) M6))
`}
        cpp={`int chain(vector<int>& p){
    int n = p.size() - 1;
    vector<vector<long long>> m(n+1, vector<long long>(n+1, 0));
    vector<vector<int>> s(n+1, vector<int>(n+1, 0));
    for (int L = 2; L <= n; ++L)
        for (int i = 1; i + L - 1 <= n; ++i) {
            int j = i + L - 1;
            m[i][j] = LLONG_MAX;
            for (int k = i; k < j; ++k) {
                long long q = m[i][k] + m[k+1][j] + 1LL*p[i-1]*p[k]*p[j];
                if (q < m[i][j]) { m[i][j] = q; s[i][j] = k; }
            }
        }
    return m[1][n];
}
`}
      />

      <h2>5. 复杂度</h2>
      <p>状态 <M>{"\\Theta(n^2)"}</M>，每状态枚举 <M>n</M> 个断点，总 <M>{"\\Theta(n^3)"}</M>。空间 <M>{"\\Theta(n^2)"}</M>。</p>

      <h2>6. 区间 DP 模板总结</h2>
      <Callout kind="insight" title="区间 DP 的三要素">
        <ol className="list-decimal pl-5">
          <li>状态 <M>{"f(l, r)"}</M>：区间 <M>[l, r]</M> 的答案；</li>
          <li>转移：枚举分割点 <M>{"k \\in [l, r)"}</M>；</li>
          <li>遍历：按区间<strong>长度递增</strong>。</li>
        </ol>
      </Callout>

      <h2>7. 同家族题目</h2>
      <ul>
        <li>石子合并：相邻合并代价等于合并之和（经典 <M>{"O(n^3)"}</M> 区间 DP）；</li>
        <li>环形石子合并（能量项链）：破环成链后枚举起点；</li>
        <li>最优三角剖分（CLRS Ex.15-6）；</li>
        <li>切割回文（LeetCode 132 Palindrome Partitioning II）；</li>
        <li><strong>区间 DP 决策单调</strong>：Knuth 优化可把 <M>{"n^3 \\to n^2"}</M>（前向星矩阵连乘也可）。</li>
      </ul>
    </ChapterLayout>
  );
}
