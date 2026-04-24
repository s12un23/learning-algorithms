import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="optimal-bst">
      <h1>最优二叉搜索树 (Optimal BST)</h1>

      <p>
        给定 <M>n</M> 个已排序的 key 和它们的访问概率 <M>{"p_1,\\dots,p_n"}</M>（还有&ldquo;未命中&rdquo;的 <M>{"q_0,\\dots,q_n"}</M>），
        构造一棵二叉搜索树使<strong>期望搜索代价</strong>最小。它是区间 DP 的&ldquo;带权版&rdquo;。
      </p>

      <h2>1. 搜索代价</h2>
      <p>在 BST 中查找 key <M>k_i</M> 的代价 = 从根到 <M>k_i</M> 的路径长度 + 1（访问次数）。</p>
      <MB>{"E[\\text{search}] = \\sum_{i=1}^n p_i \\cdot (\\text{depth}(k_i) + 1) + \\sum_{j=0}^n q_j \\cdot (\\text{depth}(d_j) + 1)"}</MB>

      <h2>2. 最优子结构</h2>
      <Callout kind="proof">
        以 <M>k_r</M> 为根的最优 BST，其左子树必须是 <M>{"k_1,\\dots,k_{r-1}"}</M> 的最优 BST（否则替换之），右子树同理。<em>剪切粘贴</em>。
      </Callout>

      <h2>3. 状态与转移</h2>
      <p>令 <M>{"c(i, j)"}</M> = key 第 <M>i+1</M> 到 <M>j</M> 构成的子 BST 期望搜索代价；<M>{"w(i, j)"}</M> 是相应权值和。</p>
      <MB>{"w(i, j) = q_i + \\sum_{k=i+1}^{j}(p_k + q_k)"}</MB>
      <MB>{"c(i, j) = w(i, j) + \\min_{i < r \\le j}\\{c(i, r-1) + c(r, j)\\},\\quad c(i, i) = q_i"}</MB>

      <Callout kind="insight" title="为何要加 w(i,j)？">
        以 <M>k_r</M> 作根，左右子树的每个点深度 +1 —— 累计多出的代价正是左右子树的<strong>所有</strong>权值和，也就是 <M>{"w(i,j) - p_r"}</M>。
        加上 <M>p_r</M>（根自身的代价）就等于 <M>{"w(i,j)"}</M>。
      </Callout>

      <h2>4. 代码</h2>
      <DualCode
        title="Optimal BST"
        python={`def optimal_bst(p, q, n):
    # 下标：key 为 1..n，虚拟结点 q_0..q_n
    INF = float('inf')
    c = [[0]*(n+1) for _ in range(n+2)]
    w = [[0]*(n+1) for _ in range(n+2)]
    r = [[0]*(n+1) for _ in range(n+2)]
    for i in range(n+1): c[i][i] = q[i]; w[i][i] = q[i]
    for length in range(1, n+1):
        for i in range(0, n - length + 1):
            j = i + length
            w[i][j] = w[i][j-1] + p[j] + q[j]
            c[i][j] = INF
            for k in range(i+1, j+1):
                t = c[i][k-1] + c[k][j] + w[i][j]
                if t < c[i][j]:
                    c[i][j] = t; r[i][j] = k
    return c[0][n], r
`}
        cpp={`// 结构与 python 类似，使用 vector<vector<double>>
`}
      />

      <h2>5. 复杂度</h2>
      <p>时间 <M>{"\\Theta(n^3)"}</M>，空间 <M>{"\\Theta(n^2)"}</M>。</p>

      <Callout kind="idea" title="Knuth 优化到 O(n²)">
        本题满足 Knuth 的<strong>决策单调性</strong>：<M>{"r(i,j-1) \\le r(i,j) \\le r(i+1,j)"}</M>。
        枚举 k 的范围被限制到 <M>{"[r(i,j-1), r(i+1,j)]"}</M>，总复杂度压到 <M>{"\\Theta(n^2)"}</M>。
      </Callout>

      <h2>6. 实际应用</h2>
      <ul>
        <li>数据库索引根据查询频率优化 BST；</li>
        <li>Huffman 编码的&ldquo;带权二叉树&rdquo;是本题的一个特例（当所有内部节点权 0、叶子带权且要求<em>前缀码</em>时，变成贪心可解的问题）；</li>
        <li>文件系统中的&ldquo;紧凑树&rdquo;缓存设计。</li>
      </ul>

      <h2>7. 与 Huffman 的区别</h2>
      <Callout kind="warn">
        Huffman 不需要保持 &ldquo;key 顺序&rdquo; —— 构造树时可以随意组合。所以它变成贪心可解的。
        而最优 BST 要求中序遍历 = 排序后的 key，因此贪心失效，必须 DP。
      </Callout>
    </ChapterLayout>
  );
}
