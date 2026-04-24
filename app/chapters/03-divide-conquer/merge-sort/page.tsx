import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import MergeSortViz from "@/components/viz/MergeSortViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="merge-sort">
      <h1>归并排序</h1>

      <p>
        归并排序由冯·诺依曼 1945 年提出，是历史上第一个&ldquo;被证明&rdquo;是 <M>{"O(n\\log n)"}</M>
        的排序算法，也是分治思想的&ldquo;招牌菜&rdquo;。学好归并，等于建立起一个&ldquo;分治模板工厂&rdquo;。
      </p>

      <h2>1. 第一性原理：为什么要先排一半？</h2>
      <Callout kind="insight">
        朴素比较排序的困境在于：每次比较两个元素只&ldquo;知道&rdquo;它们的局部顺序，信息利用率低。
        若我们先把<strong>两半各自排好</strong>，再合并，就可以用两个指针&ldquo;摩擦式&rdquo;取出更小者 —
        此时已排好序的那一半提供了极强的结构信息，合并只需 <M>O(n)</M>。
      </Callout>

      <h2>2. 算法描述</h2>
      <ol>
        <li><strong>Divide</strong>：从中点把数组分成两半；</li>
        <li><strong>Conquer</strong>：递归排好左右两半；</li>
        <li><strong>Combine</strong>：用两个指针将两个已排序数组合并。</li>
      </ol>
      <p>合并过程是归并排序的&ldquo;精华所在&rdquo;，用辅助数组存储结果，可原地交换但会让代码复杂。</p>

      <h2>3. 交互可视化</h2>
      <MergeSortViz />

      <h2>4. 代码实现</h2>
      <DualCode
        title="Merge Sort"
        python={`def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    L = merge_sort(a[:mid])
    R = merge_sort(a[mid:])
    return merge(L, R)

def merge(L, R):
    i = j = 0
    out = []
    while i < len(L) and j < len(R):
        if L[i] <= R[j]:  # <= 保证稳定性
            out.append(L[i]); i += 1
        else:
            out.append(R[j]); j += 1
    out.extend(L[i:]); out.extend(R[j:])
    return out
`}
        cpp={`void merge(vector<int>& a, int lo, int mid, int hi) {
    vector<int> tmp; tmp.reserve(hi - lo + 1);
    int i = lo, j = mid + 1;
    while (i <= mid && j <= hi)
        tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= mid) tmp.push_back(a[i++]);
    while (j <= hi)  tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); ++k)
        a[lo + k] = tmp[k];
}

void mergeSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid);
    mergeSort(a, mid + 1, hi);
    merge(a, lo, mid, hi);
}
`}
      />

      <h2>5. 正确性证明（循环不变量 + 归纳）</h2>
      <Callout kind="proof">
        <p><strong>Merge 的不变量</strong>：在每次比较前，<code>out</code> 中的元素皆 <M>{"\\le"}</M> <code>L[i]</code> 且 <M>{"\\le"}</M> <code>R[j]</code>，且 <code>out</code> 自身已排好序。</p>
        <ul>
          <li>初始：<code>out</code> 为空，显然成立；</li>
          <li>保持：取 <code>L[i],R[j]</code> 中较小者加入，不变量维持；</li>
          <li>终止：某一侧耗尽，剩余全部 append 进 out，仍保持有序。</li>
        </ul>
        <p><strong>整体</strong>：以 <M>n</M> 作归纳。<M>n=1</M> 平凡；<M>n &gt; 1</M> 时归纳假设两半已排好，Merge 正确性由上证。</p>
      </Callout>

      <h2>6. 复杂度</h2>
      <MB>{"T(n) = 2T(n/2) + \\Theta(n) \\;\\;\\Rightarrow\\;\\; T(n) = \\Theta(n \\log n)"}</MB>
      <ul>
        <li><strong>空间</strong>：<M>O(n)</M>（合并需要辅助数组）；递归栈 <M>{"O(\\log n)"}</M>；</li>
        <li><strong>最好 / 平均 / 最坏</strong> 均 <M>{"\\Theta(n\\log n)"}</M>，非常稳定；</li>
        <li><strong>稳定排序</strong>：<code>{"L[i] <= R[j]"}</code> 时取左边，相等元素相对顺序不变。</li>
      </ul>

      <h2>7. 底向上 (Bottom-Up) 版本</h2>
      <p>
        消除递归，直接按宽度 1、2、4、… 合并。易于并行化，也用于外部排序（External Merge Sort）——
        数据库的 ORDER BY 若内存装不下就是这样做的。
      </p>
      <DualCode
        title="Bottom-Up Merge Sort"
        python={`def merge_sort_iter(a):
    n = len(a)
    width = 1
    while width < n:
        for lo in range(0, n, 2 * width):
            mid = min(lo + width, n)
            hi = min(lo + 2 * width, n)
            merge_inplace(a, lo, mid, hi)
        width *= 2

def merge_inplace(a, lo, mid, hi):
    tmp = a[lo:mid] + a[mid:hi]  # 实际写法优化
    L, R = a[lo:mid], a[mid:hi]
    i = j = 0; k = lo
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: a[k] = L[i]; i += 1
        else: a[k] = R[j]; j += 1
        k += 1
    while i < len(L): a[k] = L[i]; i+=1; k+=1
    while j < len(R): a[k] = R[j]; j+=1; k+=1
`}
        cpp={`void mergeSortBU(vector<int>& a) {
    int n = a.size();
    for (int w = 1; w < n; w *= 2)
        for (int lo = 0; lo < n - w; lo += 2 * w)
            merge(a, lo, lo + w - 1, min(lo + 2 * w - 1, n - 1));
}
`}
      />

      <h2>8. 经典应用：逆序对计数</h2>
      <Callout kind="idea" title="小改动，大用处">
        合并时若 <M>{"R[j] < L[i]"}</M>，则 <code>L</code> 剩余的 <M>{"mid-i+1"}</M> 个元素都大于 <code>R[j]</code> —
        直接累加即可。由此可 <M>{"O(n\\log n)"}</M> 统计逆序对数。
      </Callout>
      <DualCode
        python={`def count_inv(a):
    def rec(a):
        n = len(a)
        if n <= 1: return a, 0
        L, cL = rec(a[:n//2])
        R, cR = rec(a[n//2:])
        merged, cM = [], 0
        i = j = 0
        while i < len(L) and j < len(R):
            if L[i] <= R[j]:
                merged.append(L[i]); i += 1
            else:
                merged.append(R[j]); j += 1
                cM += len(L) - i   # L 剩下的都比 R[j] 大
        merged.extend(L[i:]); merged.extend(R[j:])
        return merged, cL + cR + cM
    _, cnt = rec(a); return cnt

print(count_inv([5,2,6,1]))  # 5
`}
        cpp={`long long merge_count(vector<int>& a, int lo, int mid, int hi){
    long long inv = 0;
    vector<int> tmp; tmp.reserve(hi-lo+1);
    int i = lo, j = mid+1;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else { inv += mid - i + 1; tmp.push_back(a[j++]); }
    }
    while(i<=mid) tmp.push_back(a[i++]);
    while(j<=hi)  tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); ++k) a[lo+k] = tmp[k];
    return inv;
}

long long invCount(vector<int>& a, int lo, int hi){
    if (lo >= hi) return 0;
    int mid = (lo+hi)/2;
    return invCount(a,lo,mid)+invCount(a,mid+1,hi)+merge_count(a,lo,mid,hi);
}
`}
      />

      <h2>9. 与其他排序对比</h2>
      <table>
        <thead>
          <tr><th>算法</th><th>最坏</th><th>平均</th><th>空间</th><th>稳定</th><th>就地</th></tr>
        </thead>
        <tbody>
          <tr><td>归并排序</td><td><M>n\log n</M></td><td><M>n\log n</M></td><td><M>n</M></td><td>✓</td><td>✗</td></tr>
          <tr><td>快速排序</td><td><M>{"n^2"}</M></td><td><M>n\log n</M></td><td><M>\log n</M></td><td>✗</td><td>✓</td></tr>
          <tr><td>堆排序</td><td><M>n\log n</M></td><td><M>n\log n</M></td><td><M>{"1"}</M></td><td>✗</td><td>✓</td></tr>
          <tr><td>插入排序</td><td><M>{"n^2"}</M></td><td><M>{"n^2"}</M></td><td><M>{"1"}</M></td><td>✓</td><td>✓</td></tr>
        </tbody>
      </table>

      <Callout kind="note">
        工业实现：Java 的 <code>Arrays.sort(Object[])</code>、Python 的 <code>list.sort</code> 都用了 Timsort，
        核心就是自适应的自底向上归并 + 对已排序片段的优化。
      </Callout>

      <LCBox chapter="03-divide-conquer" topic="merge-sort" />
    </ChapterLayout>
  );
}
