import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("07-randomized")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 07 章 · 随机算法 (Randomized Algorithms)</h1>

      <p>
        向问题里&ldquo;加入随机硬币&rdquo;，往往能获得朴素算法无法达到的简洁与效率。
        本章介绍两类随机算法，配合<strong>期望的线性性</strong>、<strong>集中不等式</strong>等工具做分析。
      </p>

      <h2>1. Las Vegas vs. Monte Carlo</h2>
      <table>
        <thead><tr><th>类型</th><th>正确性</th><th>运行时间</th><th>代表</th></tr></thead>
        <tbody>
          <tr><td>Las Vegas</td><td>总是正确</td><td>随机</td><td>随机快排、Hash 查找</td></tr>
          <tr><td>Monte Carlo</td><td>以概率 p 正确</td><td>确定</td><td>Miller-Rabin 素性、Karger Min-Cut</td></tr>
        </tbody>
      </table>

      <h2>2. 随机快排的期望分析</h2>
      <p>见分治章节&ldquo;快速排序&rdquo;页：用指示变量证明期望比较次数 <M>{"2n H_n = O(n\\log n)"}</M>。</p>

      <h2>3. 随机 pivot 的选择</h2>
      <Callout kind="idea">
        很多算法的&ldquo;最坏情形&rdquo;依赖于特定输入。<strong>随机化输入</strong>让对手&ldquo;无法针对&rdquo;，把确定性最坏变成随机平均。
      </Callout>

      <h2>4. Hash 与 Rabin-Karp 字符串匹配</h2>
      <p>给长文本 T 和模式 P：滚动哈希每次 O(1) 更新，整体 O(n + m) 期望。</p>
      <DualCode
        python={`def rabin_karp(T, P, B=131, M=(1<<61) - 1):
    n, m = len(T), len(P)
    if n < m: return -1
    h_p = 0; h_t = 0; bm = 1
    for i in range(m):
        h_p = (h_p * B + ord(P[i])) % M
        h_t = (h_t * B + ord(T[i])) % M
        bm = (bm * B) % M
    if h_p == h_t and T[:m] == P: return 0
    for i in range(m, n):
        h_t = (h_t * B + ord(T[i]) - ord(T[i-m]) * bm) % M
        if h_t == h_p and T[i-m+1:i+1] == P: return i - m + 1
    return -1
`}
        cpp={`// 类似结构，使用 long long 模运算
`}
      />

      <h2>5. 随机性集中工具</h2>
      <ul>
        <li><strong>Markov</strong>：<M>{"P(X \\ge a) \\le E[X]/a"}</M>；</li>
        <li><strong>Chebyshev</strong>：<M>{"P(|X - \\mu| \\ge k\\sigma) \\le 1/k^2"}</M>；</li>
        <li><strong>Chernoff</strong>：指数级尾部，用于 coin-flip 求和；</li>
        <li><strong>Union Bound</strong>：<M>{"P(\\cup A_i) \\le \\sum P(A_i)"}</M>。</li>
      </ul>

      <h2>6. Miller-Rabin 素性测试</h2>
      <p>
        基于 Fermat 小定理的加强版。对 <M>n</M> 检 <M>k</M> 次，错误概率 <M>{"\\le 4^{-k}"}</M>。
        每次 <M>{"O(\\log^2 n)"}</M>，工业级密码库的主力。
      </p>

      <h2>7. 蓄水池抽样 (Reservoir Sampling)</h2>
      <Callout kind="idea">
        从<strong>未知长度的数据流</strong>中等概率选 k 个：维护大小 k 的蓄水池；第 i &gt; k 个元素以 k/i 概率替换池中随机一个。
      </Callout>
      <DualCode
        python={`import random
def reservoir(stream, k):
    pool = []
    for i, x in enumerate(stream):
        if i < k: pool.append(x)
        else:
            j = random.randint(0, i)
            if j < k: pool[j] = x
    return pool
`}
        cpp={`// 类似结构，rng 用 mt19937
`}
      />

      <h2>8. 随机化数据结构</h2>
      <ul>
        <li><strong>跳表 (Skip List)</strong>：插入时以 1/2 概率升层，期望高度 <M>{"\\log n"}</M>；</li>
        <li><strong>Treap</strong>：BST + 随机堆，高概率平衡；</li>
        <li><strong>Bloom Filter</strong>：Monte Carlo 字典，假阳不假阴。</li>
      </ul>

      <h2>9. 总结</h2>
      <Callout kind="insight">
        随机算法的魅力：<strong>把确定性分析里&ldquo;最坏情况的上界&rdquo;换成&ldquo;期望或高概率上界&rdquo;</strong>，
        换来代码简洁、常数小、理论优。在密码、机器学习、大规模系统中到处可见。
      </Callout>
    </ChapterLayout>
  );
}
