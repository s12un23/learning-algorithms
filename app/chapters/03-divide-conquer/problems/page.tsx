import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="problems">
      <h1>分治经典题目集</h1>
      <p>
        前面讲算法，这一节讲&ldquo;范式迁移&rdquo;—— 把分治从课件例题 (归并/快排) 拓展到实际会被考/会被面试问到的问题。
      </p>

      <h2>1. 两个有序数组的中位数</h2>
      <p>
        <strong>问题</strong>：两已排序数组 <M>X[0..n-1]</M>、<M>Y[0..n-1]</M>，设计 <M>{"O(\\log n)"}</M> 分治算法找 <M>2n</M> 个数的中位数。
      </p>
      <Callout kind="idea" title="思路">
        分别取两数组的中位数 <M>m_X</M>、<M>m_Y</M>：
        <ul className="list-disc pl-5 mt-1">
          <li>若相等，即为答案；</li>
          <li>若 <M>{"m_X < m_Y"}</M>：最终中位数必大于 <M>X</M> 的左半、小于 <M>Y</M> 的右半，递归 <M>{"(X[\\text{右}], Y[\\text{左}])"}</M>；</li>
          <li>对称处理。</li>
        </ul>
        <MB>{"T(n) = T(n/2) + O(1) \\;\\Rightarrow\\; O(\\log n)"}</MB>
      </Callout>
      <DualCode
        python={`def median_two(X, Y):
    # 前提：|X|==|Y|
    def rec(X, Y):
        n = len(X)
        if n == 1: return min(X[0], Y[0])
        if n == 2: return (max(X[0],Y[0]) + min(X[1],Y[1])) / 2
        half = n // 2
        mx, my = X[half], Y[(n-1)//2]
        if mx == my: return mx
        if mx < my:
            return rec(X[half:], Y[:len(Y)-half])
        else:
            return rec(X[:len(X)-half+1], Y[half-1:])
    return rec(X, Y)
`}
        cpp={`double findKth(vector<int>& A, vector<int>& B, int k){
    int i = 0, j = 0;
    while (true) {
        if (i == A.size()) return B[j + k - 1];
        if (j == B.size()) return A[i + k - 1];
        if (k == 1) return std::min(A[i], B[j]);
        int half = k / 2;
        int ai = std::min((int)A.size(), i + half) - 1;
        int bj = std::min((int)B.size(), j + half) - 1;
        if (A[ai] <= B[bj]) { k -= (ai - i + 1); i = ai + 1; }
        else { k -= (bj - j + 1); j = bj + 1; }
    }
}
`}
      />

      <h2>2. 最大子数组 (Maximum Subarray)</h2>
      <p>
        <strong>问题</strong>：给定含正负的 <M>A[0..n-1]</M>，找和最大的非空连续子数组。
      </p>
      <h3>2.1 分治解法 <M>{"O(n\\log n)"}</M></h3>
      <Callout kind="idea">
        最大子数组必属三种之一：完全在左半、完全在右半、<strong>跨越中点</strong>。
        前两者递归；跨越中点的部分用 <em>左右两向扫描</em> 合并 <M>O(n)</M>。
      </Callout>
      <DualCode
        python={`def max_subarray(a, lo, hi):
    if lo == hi: return a[lo]
    mid = (lo + hi) // 2
    left = max_subarray(a, lo, mid)
    right = max_subarray(a, mid + 1, hi)
    # cross
    s = 0; cross_l = -float('inf')
    for i in range(mid, lo - 1, -1):
        s += a[i]
        if s > cross_l: cross_l = s
    s = 0; cross_r = -float('inf')
    for i in range(mid + 1, hi + 1):
        s += a[i]
        if s > cross_r: cross_r = s
    return max(left, right, cross_l + cross_r)
`}
        cpp={`int maxSub(vector<int>& a, int lo, int hi){
    if (lo == hi) return a[lo];
    int mid = (lo + hi) / 2;
    int L = maxSub(a, lo, mid);
    int R = maxSub(a, mid + 1, hi);
    int s = 0, lb = INT_MIN;
    for (int i = mid; i >= lo; --i) { s += a[i]; lb = max(lb, s); }
    s = 0; int rb = INT_MIN;
    for (int i = mid + 1; i <= hi; ++i) { s += a[i]; rb = max(rb, s); }
    return max({L, R, lb + rb});
}
`}
      />

      <h3>2.2 Kadane 算法 <M>O(n)</M>（动态规划视角）</h3>
      <p>
        令 <M>{"f(i)"}</M> = 以 <M>a_i</M> 结尾的最大子数组和。
        <MB>{"f(i) = \\max(f(i-1) + a_i,\\; a_i)"}</MB>
        答案 <M>{"\\max_i f(i)"}</M>。这其实就是第 4 章动态规划，告诉你分治不是唯一解法。
      </p>

      <h2>3. 循环右移位数</h2>
      <p>
        <strong>问题</strong>：数组原本严格递增，被循环右移若干位。求右移位数。例 <code>[7,9,11,1,3,5]</code> → 3。
      </p>
      <Callout kind="idea">
        二分：若 <code>a[mid] &gt; a[hi]</code>，最小值在右半；否则在左半（含 mid）。最终 lo==hi 的位置即原本的 <code>a[0]</code>。
      </Callout>
      <DualCode
        python={`def rotated(a):
    lo, hi = 0, len(a) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] > a[hi]: lo = mid + 1
        else: hi = mid
    return lo    # 最小值下标，也即右移位数
`}
        cpp={`int rotated(vector<int>& a){
    int lo = 0, hi = a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
`}
      />

      <h2>4. 逆序对计数</h2>
      <p>见<em>归并排序</em>一页的&ldquo;经典应用&rdquo;小节。<M>{"O(n\\log n)"}</M>。</p>

      <h2>5. 天际线问题 (Skyline)</h2>
      <p>
        <strong>问题</strong>：LeetCode 218。给 n 座矩形建筑，输出合并轮廓。
      </p>
      <Callout kind="idea">
        分治：把建筑数组对半分，递归得左右天际线（两个线段列表），再<strong>两指针合并</strong>。
        合并时维护当前左、右的高度，取较大者作为新高度。<M>{"O(n\\log n)"}</M>。
      </Callout>

      <h2>6. 最近公共祖先 (LCA) 的 Tarjan 离线</h2>
      <p>
        分治 + 并查集：<M>{"O((n+q)\\alpha(n))"}</M>。参考贪心章&ldquo;并查集&rdquo;。
      </p>

      <h2>7. 面试常见：第 K 大 / K 小</h2>
      <ul>
        <li>小规模：排序 + 下标 <M>{"O(n\\log n)"}</M>；</li>
        <li>K 小：Quickselect 期望 <M>O(n)</M>；</li>
        <li>数据流：最小堆 <M>{"O(n\\log k)"}</M>；</li>
        <li>保证最坏：BFPRT。</li>
      </ul>

      <Callout kind="note" title="学完本章你应该有什么感觉？">
        看到&ldquo;<em>有序</em>&rdquo;想二分；看到&ldquo;<em>分半 + 合并</em>&rdquo;想归并模板；
        看到&ldquo;<em>计数某种成对关系</em>&rdquo;想归并 + 计数；看到&ldquo;<em>有代数结构</em>&rdquo;想 Karatsuba/Strassen；
        看到&ldquo;<em>卷积 / 多项式乘</em>&rdquo;想 FFT。
      </Callout>
    </ChapterLayout>
  );
}
