import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="binary-search">
      <h1>折半搜索 (Binary Search)</h1>
      <p>
        最简单、最日常，也是最容易写错的算法之一。Jon Bentley 的名句：&ldquo;90% 的工程师写不对二分&rdquo;。
        核心在于一个&ldquo;看似显然&rdquo;的不变量是否始终成立。
      </p>

      <h2>1. 问题设定</h2>
      <p>给定升序数组 <code>a[0..n-1]</code> 与目标 <code>x</code>，返回 <code>x</code> 的任意（或最左）位置，不存在返回 -1。</p>

      <h2>2. 标准模板</h2>
      <DualCode
        python={`def binary_search(a, x):
    lo, hi = 0, len(a) - 1   # 闭区间 [lo, hi]
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x: return mid
        elif a[mid] < x: lo = mid + 1
        else: hi = mid - 1
    return -1
`}
        cpp={`int binarySearch(const vector<int>& a, int x){
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;      // 防溢出
        if (a[mid] == x) return mid;
        else if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}
`}
      />

      <h2>3. 不变量分析</h2>
      <Callout kind="proof" title="循环不变量">
        &ldquo;若 <code>x</code> 存在，则必落在 <code>a[lo..hi]</code> 内。&rdquo;
        <ul className="list-disc pl-5 mt-1">
          <li>初始 <code>[0, n-1]</code> 覆盖整个数组，成立；</li>
          <li>每次比较 <code>a[mid]</code> 后把区间缩小一半，不变量仍成立；</li>
          <li>终止时 <code>lo &gt; hi</code>，区间为空 —— 如果 x 存在本应在此区间，矛盾，故 x 不存在。</li>
        </ul>
      </Callout>

      <h2>4. 为什么是 <M>{"O(\\log n)"}</M>？</h2>
      <MB>{"T(n) = T(n/2) + 1 \\;\\Rightarrow\\; T(n) = \\Theta(\\log n)"}</MB>

      <h2>5. 下界：决策树模型</h2>
      <Callout kind="insight" title="比较模型下最优">
        任何基于三分比较（&lt;、=、&gt;）的搜索算法可看作决策树。n 个可能答案，树高 <M>{"\\ge \\lceil \\log_2(n+1) \\rceil"}</M>。
        二分搜索正好构造出判定树，是比较模型下最优的。
      </Callout>

      <h2>6. &ldquo;找边界&rdquo;写法</h2>
      <p>
        更通用的二分：寻找第一个使条件为真的位置 (lower bound)。这个写法是<strong>考研 / 竞赛最实用</strong>的二分模板。
      </p>
      <DualCode
        title="lower_bound"
        python={`def lower_bound(a, x):
    """第一个 >= x 的位置，若不存在返回 len(a)"""
    lo, hi = 0, len(a)   # 左闭右开
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x: lo = mid + 1
        else: hi = mid
    return lo
`}
        cpp={`int lowerBound(const vector<int>& a, int x){
    int lo = 0, hi = a.size();     // [lo, hi)
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
`}
      />

      <h2>7. 二分的推广：答案空间二分</h2>
      <Callout kind="idea" title="&ldquo;看起来不能二分，但……&rdquo;">
        若存在单调判定 <code>check(k)</code>（越大越松 / 越紧），就可以在答案空间二分。
        经典例子：最小化最大值（如木板切割、LeetCode 410 分割数组的最大值、LeetCode 875 Koko Eating Bananas）。
        这类问题的&ldquo;第一性原理&rdquo;：答案具有单调性 ⟹ 二分。
      </Callout>

      <h2>8. 易错清单</h2>
      <ul>
        <li><strong>mid 溢出</strong>：用 <code>{"lo + (hi - lo) / 2"}</code>（Java/C++ 尤其注意 int 范围）；</li>
        <li><strong>闭 vs. 半开</strong>：全程只选一种模板；</li>
        <li><strong>等号</strong>：<code>{"while lo <= hi"}</code>（闭区间）或 <code>{"while lo < hi"}</code>（半开）不要混用；</li>
        <li><strong>更新方向</strong>：反复想清楚&ldquo;不变量&rdquo;，别机械套代码。</li>
      </ul>

      <LCBox chapter="03-divide-conquer" topic="binary-search" />
    </ChapterLayout>
  );
}
