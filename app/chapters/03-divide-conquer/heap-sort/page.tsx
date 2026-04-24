import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="heap-sort">
      <h1>堆排序</h1>
      <p>
        堆排序严格说&ldquo;不是典型的分治&rdquo;，但它共享了&ldquo;利用结构性减少比较次数&rdquo;的思想，本课作为对比放在一起。
        学它有双重意义：（1）<strong>就地 <M>{"O(n\\log n)"}</M></strong> 的排序；（2）<strong>堆</strong>是优先队列的核心数据结构，后面 Dijkstra、Huffman、Prim 都依赖它。
      </p>

      <h2>1. 什么是堆？</h2>
      <p>
        <strong>最大堆</strong>：一棵完全二叉树，满足 <code>{"A[parent(i)] >= A[i]"}</code>。
        用数组下标表示：父 = <code>{"(i-1)/2"}</code>，左 = <code>2i+1</code>，右 = <code>2i+2</code>。
      </p>

      <h2>2. 两大操作</h2>
      <h3>2.1 下沉 <code>sift_down(i, n)</code></h3>
      <p>把节点 i 与较大孩子交换，递归到交换位置，直到无需交换。单次耗时 <M>{"O(\\log n)"}</M>。</p>

      <h3>2.2 建堆 <code>build_max_heap</code></h3>
      <p>
        从 <code>{"i = n/2 - 1"}</code> 向下遍历到 0，每个节点做一次 sift_down。
      </p>

      <Callout kind="insight" title="建堆为什么只要 O(n)？">
        直觉上像是 <M>{"n\\cdot \\log n"}</M>，但大多数节点其实在底部（高度低，sift 得浅）。严格求和：
        <MB>{"\\sum_{h=0}^{\\log n} \\frac{n}{2^{h+1}} \\cdot h = O(n) \\cdot \\sum_{h=0}^{\\infty} \\frac{h}{2^h} = O(n)"}</MB>
        这是一个&ldquo;分摊到树底&rdquo;的经典求和。
      </Callout>

      <h2>3. 排序过程</h2>
      <ol>
        <li>建最大堆（<M>O(n)</M>）；</li>
        <li>循环 <M>{"n - 1"}</M> 次：将堆顶（最大）与末尾交换，堆规模减 1，对新堆顶 sift_down（<M>{"\\log n"}</M>）；</li>
        <li>最终数组升序。</li>
      </ol>
      <MB>{"T(n) = O(n) + (n-1)\\cdot O(\\log n) = O(n\\log n)"}</MB>

      <h2>4. 代码</h2>
      <DualCode
        title="Heap Sort (in-place)"
        python={`def sift_down(a, i, n):
    while True:
        l, r = 2*i + 1, 2*i + 2
        largest = i
        if l < n and a[l] > a[largest]: largest = l
        if r < n and a[r] > a[largest]: largest = r
        if largest == i: return
        a[i], a[largest] = a[largest], a[i]
        i = largest

def heap_sort(a):
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(a, i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift_down(a, 0, end)
`}
        cpp={`void siftDown(vector<int>& a, int i, int n){
    while (true) {
        int l = 2*i + 1, r = 2*i + 2, b = i;
        if (l < n && a[l] > a[b]) b = l;
        if (r < n && a[r] > a[b]) b = r;
        if (b == i) return;
        std::swap(a[i], a[b]);
        i = b;
    }
}

void heapSort(vector<int>& a){
    int n = a.size();
    for (int i = n/2 - 1; i >= 0; --i) siftDown(a, i, n);
    for (int end = n - 1; end > 0; --end) {
        std::swap(a[0], a[end]);
        siftDown(a, 0, end);
    }
}
`}
      />

      <h2>5. 堆排序的优点与局限</h2>
      <ul>
        <li><strong>就地</strong>排序：空间 <M>O(1)</M>（递归改迭代版本）；</li>
        <li><strong>最坏 / 平均 / 最好</strong>都是 <M>{"\\Theta(n\\log n)"}</M>，很稳定；</li>
        <li><strong>不稳定</strong>：相同 key 的相对顺序可能被交换；</li>
        <li>实际常数比快排大一点，因此&ldquo;快排够用时&rdquo;一般不选堆排序，但作为 Introsort 的保底很重要。</li>
      </ul>

      <h2>6. 应用：优先队列</h2>
      <p>
        更有用的场景：实现优先队列。支持 <code>push</code>（O(log n)）、<code>pop_max</code>（O(log n)）。
        Python 标准库 <code>heapq</code> 是最小堆，C++ 有 <code>priority_queue</code>。
      </p>
      <Callout kind="note">
        后续 Dijkstra / Prim / Huffman / K-way merge 都要靠优先队列。堆是这些算法效率的&ldquo;隐形引擎&rdquo;。
      </Callout>
    </ChapterLayout>
  );
}
