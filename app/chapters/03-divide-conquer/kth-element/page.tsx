import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="kth-element">
      <h1>第 k 小元素 · BFPRT（中位数的中位数）</h1>
      <p>
        问题：给定一个<strong>未排序</strong>的数组 <M>A[0..n-1]</M>，找出第 <M>k</M> 小的元素。
        排序可 <M>{"O(n\\log n)"}</M>；能否做到严格 <strong>线性 <M>O(n)</M></strong>？<br />
        答案是肯定的 —— 1973 年 Blum-Floyd-Pratt-Rivest-Tarjan 设计出 BFPRT 算法（又称<em>Median of Medians</em>）。
      </p>

      <h2>1. 简单版：随机快选 (Quickselect)</h2>
      <p>
        像快排，但只递归<strong>包含目标的那一侧</strong>。期望 <M>O(n)</M>，最坏 <M>{"O(n^2)"}</M>。
      </p>
      <DualCode
        title="Randomized Quickselect"
        python={`import random

def quickselect(a, k):
    if len(a) == 1: return a[0]
    pivot = random.choice(a)
    lo = [x for x in a if x < pivot]
    eq = [x for x in a if x == pivot]
    hi = [x for x in a if x > pivot]
    if k < len(lo):            return quickselect(lo, k)
    elif k < len(lo) + len(eq): return pivot
    else:                       return quickselect(hi, k - len(lo) - len(eq))
`}
        cpp={`int quickselect(vector<int>& a, int k){
    std::shuffle(a.begin(), a.end(), rng);
    int lo = 0, hi = a.size() - 1;
    while (true) {
        int p = partition(a, lo, hi);    // 见快排
        if (p == k) return a[p];
        if (p < k) lo = p + 1;
        else       hi = p - 1;
    }
}
`}
      />
      <Callout kind="proof" title="期望 O(n)">
        随机 pivot 下期望分出 3/4 的&ldquo;好划分&rdquo;（pivot 位于中间 50%），递推：
        <MB>{"T(n) \\le T(3n/4) + n \\;\\Rightarrow\\; T(n) = O(n)"}</MB>
      </Callout>

      <h2>2. BFPRT：最坏 <M>O(n)</M></h2>
      <Callout kind="insight" title="关键思想">
        要保证最坏 <M>O(n)</M>，必须每次选到&ldquo;足够好&rdquo;的 pivot。BFPRT 用&ldquo;中位数的中位数&rdquo;来保证：
        <ol className="list-decimal pl-5 mt-1">
          <li>把 <M>n</M> 个元素按 5 个一组分组，共 <M>{"\\lceil n/5 \\rceil"}</M> 组；</li>
          <li>每组内排序取中位数，得 <M>{"\\lceil n/5 \\rceil"}</M> 个 &ldquo;小中位&rdquo;；</li>
          <li>递归找这些中位数的中位数 <M>m^\star</M>，作为 pivot；</li>
          <li>按 <M>m^\star</M> 划分，递归目标侧。</li>
        </ol>
      </Callout>

      <h2>3. 为什么 <M>m^\star</M> 这么好？</h2>
      <Callout kind="proof">
        至少有一半的组（<M>{"\\lceil n/10\\rceil"}</M> 组）其中位数 <M>{"\\le m^\\star"}</M>。这些组里<em>每组至少 3 个</em>元素 <M>{"\\le m^\\star"}</M>（组内中位 + 两个更小）。
        除去含 <M>m^\star</M> 那组 和 可能不满 5 人的尾组（最多减 6 个），至少有
        <MB>{"3 \\left(\\left\\lceil \\frac{n}{10}\\right\\rceil - 2\\right) \\;\\ge\\; \\frac{3n}{10} - 6 \\text{ 个元素} \\le m^\\star"}</MB>
        对称地，至少同样多的元素 <M>\ge m^\star</M>。故 pivot 后较大一侧 <M>{"\\le \\tfrac{7n}{10}+6"}</M>。
      </Callout>

      <h2>4. 递推式与求解</h2>
      <MB>{"T(n) = \\underbrace{T(\\lceil n/5\\rceil)}_{\\text{找 medians 的 median}} + \\underbrace{T(7n/10 + 6)}_{\\text{递归目标侧}} + \\underbrace{O(n)}_{\\text{分组 + partition}}"}</MB>
      <p>
        关键点：<M>{"1/5 + 7/10 = 9/10 < 1"}</M>，故可用替换法证明 <M>T(n) = O(n)</M>。
      </p>
      <Callout kind="proof" title="替换法">
        假设 <M>{"T(k) \\le ck"}</M> 对 <M>k &lt; n</M> 成立。则
        <MB>{"T(n) \\le c\\cdot n/5 + c\\cdot(7n/10+6) + an = (9c/10)n + 6c + an"}</MB>
        取 <M>c \ge 20a</M>（并处理小的基础情形）可得 <M>{"T(n) \\le cn"}</M>。
      </Callout>

      <h2>5. 代码</h2>
      <DualCode
        title="Median of Medians"
        python={`def select(a, k):
    if len(a) <= 5:
        return sorted(a)[k]
    # 1) 分组，每组 5 个，取各组中位
    groups = [sorted(a[i:i+5]) for i in range(0, len(a), 5)]
    medians = [g[len(g)//2] for g in groups]
    # 2) 递归找 medians 的中位
    pivot = select(medians, len(medians)//2)
    # 3) 三路划分
    lo = [x for x in a if x < pivot]
    eq = [x for x in a if x == pivot]
    hi = [x for x in a if x > pivot]
    if k < len(lo): return select(lo, k)
    elif k < len(lo) + len(eq): return pivot
    else: return select(hi, k - len(lo) - len(eq))
`}
        cpp={`// 为简洁只给出接口与结构；生产代码请就地 partition
int select(vector<int> a, int k){
    if (a.size() <= 5) { sort(a.begin(), a.end()); return a[k]; }
    vector<int> medians;
    for (int i = 0; i < (int)a.size(); i += 5) {
        int r = min((int)a.size(), i + 5);
        sort(a.begin()+i, a.begin()+r);
        medians.push_back(a[i + (r-i)/2]);
    }
    int pivot = select(medians, medians.size()/2);
    // 分三段并递归
    // ...
}
`}
      />

      <h2>6. 实际工程选择</h2>
      <ul>
        <li>常数比 quickselect 大得多，工程很少用 BFPRT；</li>
        <li>C++ <code>std::nth_element</code> 是 Introselect：先 quickselect 若干次递归，若过深切到中位数的中位数；</li>
        <li>Python <code>heapq.nlargest(k, a)</code> 用堆，<M>{"O(n\\log k)"}</M>，<M>k</M> 很小时最实用。</li>
      </ul>

      <Callout kind="note">
        MIT 6.046 有整整一节&ldquo;Lecture 5: Median Finding&rdquo;以 BFPRT 作为线性时间算法设计的&ldquo;范式级&rdquo;例子 —— 它告诉我们：
        <strong>用小的预处理（找好 pivot）换掉一个糟糕的最坏情况</strong>。
      </Callout>
    </ChapterLayout>
  );
}
