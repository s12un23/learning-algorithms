import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import QuickSortViz from "@/components/viz/QuickSortViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="quick-sort">
      <h1>快速排序</h1>

      <p>
        1961 年 Tony Hoare 发明。实现简短、常数小，是 C 标准库 <code>qsort</code>、C++ <code>std::sort</code>
        的历史原型。它是<strong>期望 <M>{"O(n\\log n)"}</M></strong> 但最坏 <M>{"O(n^2)"}</M> 的代表。
        理解&ldquo;分而治之&rdquo;如何与为何能工作，快排是绕不开的必修。
      </p>

      <h2>1. 核心想法</h2>
      <Callout kind="insight" title="&ldquo;把坐标定住，元素自己站队&rdquo;">
        选一个基准 <M>x</M>。经过一次扫描后让：左侧所有元素 <M>&lt; x</M>、右侧所有 <M>\ge x</M>、x 自己落到最终位置。
        然后对左右两段递归。<strong>合并是免费的</strong> —— 两边已经在正确区间。
      </Callout>

      <h2>2. 算法（Lomuto 版）</h2>
      <ol>
        <li>取首元素 <code>a[lo]</code> 作为基准 <code>x</code>；</li>
        <li>维护分界指针 <code>p</code>（初始 <code>= lo</code>）：不变量：<code>a[lo+1..p]</code> 全 <M>&lt; x</M>，<code>a[p+1..i-1]</code> 全 <M>{"\\ge"}</M> x；</li>
        <li>从 <code>i=lo+1</code> 到 <code>hi</code>：若 <code>a[i] &lt; x</code>，把 <code>a[i]</code> 交换到 <code>a[++p]</code>；</li>
        <li>最后交换 <code>a[lo]</code> 与 <code>a[p]</code>，基准就位；递归 <code>[lo, p-1]</code> 与 <code>[p+1, hi]</code>。</li>
      </ol>

      <h2>3. 交互可视化</h2>
      <QuickSortViz />

      <h2>4. 代码实现</h2>
      <DualCode
        title="Quick Sort"
        python={`import random

def quick_sort(a, lo=0, hi=None):
    if hi is None: hi = len(a) - 1
    if lo >= hi: return
    p = partition(a, lo, hi)
    quick_sort(a, lo, p - 1)
    quick_sort(a, p + 1, hi)

def partition(a, lo, hi):
    # 随机选 pivot 防止最坏情况
    r = random.randint(lo, hi)
    a[lo], a[r] = a[r], a[lo]
    x = a[lo]
    p = lo
    for i in range(lo + 1, hi + 1):
        if a[i] < x:
            p += 1
            a[p], a[i] = a[i], a[p]
    a[lo], a[p] = a[p], a[lo]
    return p
`}
        cpp={`#include <random>
std::mt19937 rng(std::random_device{}());

int partition(vector<int>& a, int lo, int hi) {
    int r = std::uniform_int_distribution<int>(lo, hi)(rng);
    std::swap(a[lo], a[r]);
    int x = a[lo], p = lo;
    for (int i = lo + 1; i <= hi; ++i)
        if (a[i] < x) std::swap(a[++p], a[i]);
    std::swap(a[lo], a[p]);
    return p;
}

void quickSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
}
`}
      />

      <h2>5. 复杂度深度分析</h2>
      <h3>5.1 最坏情况：<M>{"O(n^2)"}</M></h3>
      <p>
        当 pivot 每次选到极值（例如已排序数组且总选第一个），划分退化为 <M>{"T(n)=T(n-1)+n"}</M>：
      </p>
      <MB>{"T(n) = n + (n-1) + \\cdots + 1 = \\Theta(n^2)"}</MB>

      <h3>5.2 最好情况：完美平分</h3>
      <MB>{"T(n) = 2T(n/2) + n = \\Theta(n \\log n)"}</MB>

      <h3>5.3 平均情况（随机 pivot）：<M>{"O(n\\log n)"}</M></h3>
      <Callout kind="proof" title="期望分析：用指示变量">
        设 <M>{"X_{ij}"}</M> 为指示变量，表示最终排好序后第 <M>i</M> 小和第 <M>j</M> 小元素（<M>i&lt;j</M>）在快排中&ldquo;被比较&rdquo;的次数。
        <ul>
          <li>两元素一旦被比较就有一个是 pivot，之后永不再比较 —— 所以 <M>{"X_{ij} \\in \\{0, 1\\}"}</M>；</li>
          <li><M>i</M>、<M>j</M> 被比较 ⟺ 在 <M>{"\\{i, i+1, \\dots, j\\}"}</M> 这 <M>{"j-i+1"}</M> 个元素中，<strong>最早被选为 pivot 的</strong>恰是 i 或 j；</li>
          <li>随机 pivot 下概率 <M>{"= 2/(j-i+1)"}</M>。</li>
        </ul>
        总比较次数期望：
        <MB>{"E[\\text{cmp}] = \\sum_{i<j} \\frac{2}{j-i+1} = 2\\sum_{k=2}^{n} \\frac{n - k + 1}{k} = 2n H_n - \\Theta(n) = O(n\\log n)"}</MB>
      </Callout>

      <h2>6. 三路划分（处理大量重复元素）</h2>
      <Callout kind="idea" title="Dutch National Flag (Dijkstra)">
        当数组里很多元素等于 pivot，朴素快排浪费时间继续递归它们。三路划分把数组分成 <strong>&lt; x、= x、&gt; x</strong> 三段，等于的部分无需再排。
      </Callout>
      <DualCode
        python={`def quick_sort3(a, lo=0, hi=None):
    if hi is None: hi = len(a) - 1
    if lo >= hi: return
    x = a[lo]
    lt, i, gt = lo, lo, hi     # a[lo..lt-1]<x, a[lt..i-1]=x, a[gt+1..hi]>x
    while i <= gt:
        if a[i] < x:
            a[lt], a[i] = a[i], a[lt]; lt += 1; i += 1
        elif a[i] > x:
            a[i], a[gt] = a[gt], a[i]; gt -= 1
        else:
            i += 1
    quick_sort3(a, lo, lt - 1)
    quick_sort3(a, gt + 1, hi)
`}
        cpp={`void quickSort3(vector<int>& a, int lo, int hi){
    if (lo >= hi) return;
    int x = a[lo], lt = lo, i = lo, gt = hi;
    while (i <= gt) {
        if (a[i] < x)      std::swap(a[lt++], a[i++]);
        else if (a[i] > x) std::swap(a[i], a[gt--]);
        else               ++i;
    }
    quickSort3(a, lo, lt - 1);
    quickSort3(a, gt + 1, hi);
}
`}
      />

      <h2>7. 避免最坏情况的三种方法</h2>
      <ul>
        <li><strong>随机化 pivot</strong>：期望 <M>{"n\\log n"}</M>，最常用；</li>
        <li><strong>三数取中</strong>：取首、中、尾三者的中位数作为 pivot，常数更好；</li>
        <li><strong>Introsort</strong>：递归深度超过 <M>{"2\\log n"}</M> 时切换到堆排序 —— C++ STL 就是这么做的，保证最坏 <M>{"n\\log n"}</M>。</li>
      </ul>

      <h2>8. 小结</h2>
      <Callout kind="note">
        <ul className="list-disc pl-5">
          <li>快排的&ldquo;合并&rdquo;是 <strong>0</strong> 代价，这是它比归并快的根源；</li>
          <li>平均 <M>{"n\\log n"}</M> 的证明用到了<strong>期望的线性性</strong>（第 2 章预热过）；</li>
          <li>竞赛 / 面试里不要手写 <code>rand() % n</code>，用 <code>mt19937</code> 更安全；</li>
          <li>接下来 <em>第 k 小元素 (BFPRT)</em> 就是在快排基础上&ldquo;只递归一侧&rdquo;的版本。</li>
        </ul>
      </Callout>

      <LCBox chapter="03-divide-conquer" topic="quick-sort" />
    </ChapterLayout>
  );
}
