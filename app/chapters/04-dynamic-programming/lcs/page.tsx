import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import LCSViz from "@/components/viz/LCSViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="lcs">
      <h1>最长公共子序列 (LCS)</h1>
      <p>
        DP 世界里最家喻户晓的题目。Unix <code>diff</code>、DNA 序列比对、Git 合并算法都使用 LCS。
        本页用它把<strong>二维 DP</strong>讲透：状态定义、转移、方案还原、空间压缩。
      </p>

      <h2>1. 子序列定义</h2>
      <p>
        序列 <M>{"X = \\langle x_1, \\dots, x_m\\rangle"}</M>，存在递增下标 <M>{"i_1 < i_2 < \\dots < i_k"}</M>，则 <M>{"Z = \\langle x_{i_1}, \\dots, x_{i_k}\\rangle"}</M> 是 <M>X</M> 的子序列。
        公共子序列：既是 X 又是 Y 的子序列。LCS：长度最长的公共子序列。
      </p>

      <h2>2. 最优子结构</h2>
      <Callout kind="proof">
        设 <M>{"Z=\\langle z_1,\\dots,z_k\\rangle"}</M> 是 X 和 Y 的 LCS：
        <ul className="list-disc pl-5">
          <li>若 <M>{"x_m = y_n"}</M>，则 <M>{"z_k = x_m = y_n"}</M>，且 <M>{"Z_{k-1}"}</M> 是 <M>{"X_{m-1}, Y_{n-1}"}</M> 的 LCS；</li>
          <li>若 <M>{"x_m \\neq y_n"}</M> 且 <M>{"z_k \\neq x_m"}</M>，则 <M>Z</M> 是 <M>{"X_{m-1}, Y"}</M> 的 LCS；</li>
          <li>若 <M>{"x_m \\neq y_n"}</M> 且 <M>{"z_k \\neq y_n"}</M>，则 <M>Z</M> 是 <M>{"X, Y_{n-1}"}</M> 的 LCS。</li>
        </ul>
        剪切粘贴：若某子问题解不最优，则可替换后得到更长的 Z，矛盾。
      </Callout>

      <h2>3. 递推</h2>
      <p>令 <M>{"c[i][j]"}</M> = X 前 i 字符与 Y 前 j 字符的 LCS 长度：</p>
      <MB>{"c[i][j] = \\begin{cases}0 & i=0 \\text{ 或 } j=0\\\\ c[i-1][j-1]+1 & x_i = y_j\\\\ \\max(c[i-1][j], c[i][j-1]) & x_i \\ne y_j\\end{cases}"}</MB>

      <h2>4. 交互可视化（带回溯路径）</h2>
      <LCSViz />

      <h2>5. 代码 + 还原</h2>
      <DualCode
        title="LCS"
        python={`def lcs(X, Y):
    m, n = len(X), len(Y)
    c = [[0]*(n+1) for _ in range(m+1)]
    b = [[""]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            if X[i-1] == Y[j-1]:
                c[i][j] = c[i-1][j-1] + 1; b[i][j] = "↖"
            elif c[i-1][j] >= c[i][j-1]:
                c[i][j] = c[i-1][j];      b[i][j] = "↑"
            else:
                c[i][j] = c[i][j-1];      b[i][j] = "←"

    i, j = m, n; out = []
    while i > 0 and j > 0:
        if b[i][j] == "↖": out.append(X[i-1]); i -= 1; j -= 1
        elif b[i][j] == "↑": i -= 1
        else: j -= 1
    return c[m][n], "".join(reversed(out))

print(lcs("ABCBDAB", "BDCABA"))   # (4, 'BCBA' or 'BDAB')
`}
        cpp={`pair<int,string> lcs(const string& X, const string& Y){
    int m = X.size(), n = Y.size();
    vector<vector<int>> c(m+1, vector<int>(n+1, 0));
    for (int i = 1; i <= m; ++i)
        for (int j = 1; j <= n; ++j) {
            if (X[i-1] == Y[j-1]) c[i][j] = c[i-1][j-1] + 1;
            else c[i][j] = std::max(c[i-1][j], c[i][j-1]);
        }
    string s; int i = m, j = n;
    while (i > 0 && j > 0) {
        if (X[i-1] == Y[j-1]) { s.push_back(X[i-1]); --i; --j; }
        else if (c[i-1][j] >= c[i][j-1]) --i;
        else --j;
    }
    std::reverse(s.begin(), s.end());
    return {c[m][n], s};
}
`}
      />

      <h2>6. 复杂度</h2>
      <p>时间 <M>{"\\Theta(mn)"}</M>，空间 <M>{"\\Theta(mn)"}</M>。</p>

      <h2>7. 空间压缩</h2>
      <Callout kind="idea">
        转移只依赖 <em>上一行 + 当前行</em>，可压至 <M>O(n)</M>；若只要长度不要路径，<strong>两行滚动数组</strong>即可。
      </Callout>
      <DualCode
        python={`def lcs_len(X, Y):
    m, n = len(X), len(Y)
    if n > m: X, Y, m, n = Y, X, n, m
    prev = [0] * (n + 1)
    for i in range(1, m + 1):
        cur = [0] * (n + 1)
        for j in range(1, n + 1):
            if X[i-1] == Y[j-1]:
                cur[j] = prev[j-1] + 1
            else:
                cur[j] = max(prev[j], cur[j-1])
        prev = cur
    return prev[n]
`}
        cpp={`int lcsLen(const string& X, const string& Y){
    int m = X.size(), n = Y.size();
    if (n > m) return lcsLen(Y, X);
    vector<int> prev(n+1, 0), cur(n+1, 0);
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (X[i-1] == Y[j-1]) cur[j] = prev[j-1] + 1;
            else cur[j] = std::max(prev[j], cur[j-1]);
        }
        prev.swap(cur); std::fill(cur.begin(), cur.end(), 0);
    }
    return prev[n];
}
`}
      />

      <h2>8. Hirschberg 的 <M>O(m+n)</M> 空间</h2>
      <Callout kind="insight">
        若想同时保留<em>长度 + 路径</em>但只用线性空间：Hirschberg 分治法，把 X 对半分，
        用两遍空间压缩 DP 找出 &ldquo;最优切点&rdquo;<M>k</M>，然后递归解 <M>{"(X_{1..m/2}, Y_{1..k})"}</M> 和 <M>{"(X_{m/2+1..m}, Y_{k+1..n})"}</M>。
        <MB>{"T(m,n) = T(m/2, k) + T(m/2, n-k) + O(mn) = O(mn),\\; S(m,n) = O(m+n)"}</MB>
      </Callout>

      <h2>9. 变体</h2>
      <ul>
        <li><strong>LCS 个数</strong>：把 max 换成 sum；</li>
        <li><strong>最短公共父序列 SCS</strong>：<M>{"|X| + |Y| - \\text{LCS}"}</M>；</li>
        <li><strong>两个字符串相似度</strong>：编辑距离（下一页）；</li>
        <li><strong>最长递增子序列 LIS</strong>：与排序后的 LCS 等价。</li>
      </ul>

      <LCBox chapter="04-dynamic-programming" topic="lcs" />
    </ChapterLayout>
  );
}
