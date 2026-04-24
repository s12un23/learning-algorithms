import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="edit-distance">
      <h1>编辑距离 · Levenshtein Distance</h1>

      <p>
        <strong>问题</strong>：把字符串 X 变成字符串 Y 至少需要多少次操作？操作包括：插入一个字符、删除一个字符、替换一个字符。
        这是拼写检查、DNA 比对、Git 最小变更的经典问题。
      </p>

      <h2>1. 状态与转移</h2>
      <p>令 <M>{"d[i][j]"}</M> = X 前 i 字符变 Y 前 j 字符的最少操作数。</p>
      <MB>{"d[i][j] = \\begin{cases} j & i = 0 \\\\ i & j = 0 \\\\ d[i-1][j-1] & x_i = y_j \\\\ 1 + \\min(d[i-1][j],\\, d[i][j-1],\\, d[i-1][j-1]) & x_i \\ne y_j \\end{cases}"}</MB>
      <ul>
        <li><M>{"d[i-1][j] + 1"}</M>：删除 <M>x_i</M>；</li>
        <li><M>{"d[i][j-1] + 1"}</M>：在 X 末尾插入 <M>y_j</M>；</li>
        <li><M>{"d[i-1][j-1] + 1"}</M>：把 <M>x_i</M> 替换成 <M>y_j</M>。</li>
      </ul>

      <Callout kind="insight" title="为什么不看 x_i 与 y_j 不相邻的位置？">
        所有操作都发生在&ldquo;尾部&rdquo;，这是状态定义 <M>{"d[i][j] = \\text{前缀对前缀}"}</M> 的约束。
        这种&ldquo;化编辑操作为前缀转移&rdquo;的转化是 LCS / 编辑距离一大类题的灵魂。
      </Callout>

      <h2>2. 代码（含回溯）</h2>
      <DualCode
        title="Edit Distance"
        python={`def edit_distance(X, Y):
    m, n = len(X), len(Y)
    d = [[0]*(n+1) for _ in range(m+1)]
    for i in range(m+1): d[i][0] = i
    for j in range(n+1): d[0][j] = j
    for i in range(1, m+1):
        for j in range(1, n+1):
            if X[i-1] == Y[j-1]:
                d[i][j] = d[i-1][j-1]
            else:
                d[i][j] = 1 + min(d[i-1][j], d[i][j-1], d[i-1][j-1])
    return d[m][n]

print(edit_distance("kitten", "sitting"))   # 3
`}
        cpp={`int editDistance(const string& X, const string& Y){
    int m = X.size(), n = Y.size();
    vector<vector<int>> d(m+1, vector<int>(n+1));
    for (int i = 0; i <= m; ++i) d[i][0] = i;
    for (int j = 0; j <= n; ++j) d[0][j] = j;
    for (int i = 1; i <= m; ++i)
        for (int j = 1; j <= n; ++j) {
            if (X[i-1] == Y[j-1]) d[i][j] = d[i-1][j-1];
            else d[i][j] = 1 + std::min({d[i-1][j], d[i][j-1], d[i-1][j-1]});
        }
    return d[m][n];
}
`}
      />

      <h2>3. 复杂度与空间压缩</h2>
      <p>
        时间 <M>{"\\Theta(mn)"}</M>。空间可压到 <M>O(\min(m,n))</M> —— 滚动数组即可，若需要路径则用 Hirschberg 法（见 LCS 章节）。
      </p>

      <h2>4. 变体</h2>
      <ul>
        <li><strong>带权</strong>：插/删/替换代价不同；</li>
        <li><strong>相邻转置</strong>（Damerau-Levenshtein）：多一种操作 swap；</li>
        <li><strong>OCR 后处理</strong>：<em>0/O</em>、<em>1/l</em> 替换代价更低；</li>
        <li><strong>带通配符</strong>：LeetCode 44；</li>
        <li><strong>Regex 匹配</strong>：LeetCode 10。</li>
      </ul>

      <h2>5. 关联概念</h2>
      <Callout kind="idea" title="LCS + 编辑距离 = 对偶">
        若只有&ldquo;插入 / 删除&rdquo;两种操作（无替换）：<M>{"\\text{edit}(X, Y) = m + n - 2\\,\\text{LCS}(X, Y)"}</M>。
        这条恒等式把 LCS 和编辑距离紧紧绑定，也解释了为什么两者 DP 结构几乎一样。
      </Callout>

      <h2>6. 工程小贴士</h2>
      <ul>
        <li>Python 的 <code>difflib.SequenceMatcher</code> 使用启发式加速的编辑距离计算；</li>
        <li>大规模字符串（基因组级别）：BWT + FM-index，编辑距离可在 <M>{"O(n)"}</M> 近似；</li>
        <li>带阈值 k：Ukkonen 算法 <M>O(kn)</M>。</li>
      </ul>
    </ChapterLayout>
  );
}
