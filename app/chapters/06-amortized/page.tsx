import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("06-amortized")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 06 章 · 摊还分析 (Amortized Analysis)</h1>

      <p>
        最坏情况分析过于悲观：有些数据结构<strong>偶尔慢一次、大部分时候快</strong>（如动态数组扩容、栈的 multi-pop）。
        摊还分析让我们把总代价均摊到每次操作，得到更精准的平均性能保证 —— 注意这<strong>不是平均情形分析</strong>，而是<em>最坏情况下的均摊</em>。
      </p>

      <h2>1. 聚合分析 (Aggregate Method)</h2>
      <p>
        先算 n 次操作的<strong>总代价</strong> T(n)，再取 <code>T(n) / n</code> 作为每次操作的均摊代价。
      </p>

      <Callout kind="idea" title="例：栈的 MULTIPOP">
        n 次 PUSH/POP/MULTIPOP 混合，虽然 MULTIPOP 一次可能很慢，但每个元素<em>至多被 POP 一次</em>，总代价 <M>O(n)</M>。
        每次操作均摊 <M>O(1)</M>。
      </Callout>

      <h2>2. 记账法 (Accounting Method)</h2>
      <p>
        给每个操作指定&ldquo;均摊代价&rdquo;<M>\hat c_i</M>，让 <M>\hat c_i &gt; c_i</M> 时，把差额&ldquo;存&rdquo;到数据结构上；
        后续昂贵操作用存款支付，使总代价始终 <M>{"\\ge 0"}</M>。
      </p>

      <Callout kind="idea" title="例：动态数组 (Vector)">
        插入均摊代价 <M>3</M>：1 单位用于本次插入，2 单位存起来；触发扩容时（拷贝 k 元素），拷贝的 k 单位由之前存下的 2k 单位覆盖。
      </Callout>

      <h2>3. 势能法 (Potential Method)</h2>
      <p>
        定义势函数 <M>{"\\Phi(D_i) \\ge \\Phi(D_0) = 0"}</M>。第 i 次操作均摊代价：
      </p>
      <MB>{"\\hat c_i = c_i + \\Phi(D_i) - \\Phi(D_{i-1})"}</MB>
      <p>总均摊 <M>{"\\ge"}</M> 总实际代价（因 <M>{"\\Phi \\ge 0"}</M>）。选合适的 <M>\Phi</M> 就能把&ldquo;慢操作&rdquo;均摊下来。</p>

      <Callout kind="idea" title="例：二进制计数器">
        n 次加 1 操作，令 <M>\Phi</M> = 当前 1 的个数。每次翻转 k 个 1 到 0 代价 k，但 <M>\Phi</M> 下降 k；新 1 加回一个使 <M>\Phi</M> 升 1。
        均摊 <M>\hat c = 2</M>，n 次共 <M>O(n)</M>。
      </Callout>

      <h2>4. 三法对比</h2>
      <table>
        <thead><tr><th>方法</th><th>哲学</th><th>适合场景</th></tr></thead>
        <tbody>
          <tr><td>聚合</td><td>算总账</td><td>操作同质</td></tr>
          <tr><td>记账</td><td>预存透支</td><td>直观、易讲</td></tr>
          <tr><td>势能</td><td>能量守恒</td><td>推导最灵活</td></tr>
        </tbody>
      </table>

      <h2>5. 经典应用</h2>
      <ul>
        <li><strong>动态数组</strong>：均摊 <M>O(1)</M> append；</li>
        <li><strong>斐波那契堆</strong>：decrease-key 均摊 <M>O(1)</M>，用于 Dijkstra / Prim 理论最优；</li>
        <li><strong>伸展树 (Splay Tree)</strong>：均摊 <M>O(\log n)</M>；</li>
        <li><strong>并查集</strong>：均摊 <M>{"O(\\alpha(n))"}</M>；</li>
        <li><strong>Graham 凸包扫描</strong>：总操作 <M>O(n)</M>。</li>
      </ul>

      <h2>6. 动态数组均摊分析（完整）</h2>
      <DualCode
        title="Dynamic Array Append"
        python={`class Vec:
    def __init__(self):
        self.a = [None] * 1; self.n = 0; self.cap = 1
    def push(self, x):
        if self.n == self.cap:
            newa = [None] * (self.cap * 2)
            for i in range(self.n): newa[i] = self.a[i]
            self.a = newa; self.cap *= 2
        self.a[self.n] = x; self.n += 1
`}
        cpp={`template<class T>
class Vec {
    T* a; int n = 0, cap = 1;
public:
    Vec(): a(new T[1]) {}
    void push(T x) {
        if (n == cap) {
            T* b = new T[cap*2];
            for (int i = 0; i < n; ++i) b[i] = a[i];
            delete[] a; a = b; cap *= 2;
        }
        a[n++] = x;
    }
};
`}
      />
      <p>
        势能法：<M>\Phi = 2n - cap</M>。非扩容：<M>\hat c = 1 + 2 = 3</M>；扩容：<M>\hat c = n + 1 + (2(n+1) - 2n - n) = 3</M>。均摊 <M>O(1)</M>。
      </p>

      <Callout kind="note">
        延伸阅读：CLRS Ch. 17；Tarjan 的 <em>Data Structures and Network Algorithms</em> 第 3 章是摊还分析&ldquo;圣经&rdquo;。
      </Callout>
    </ChapterLayout>
  );
}
