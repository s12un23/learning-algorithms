import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="lis">
      <h1>最长递增子序列 (LIS)</h1>

      <p>
        <strong>问题</strong>：给定 <M>a[0..n-1]</M>，求最长严格递增子序列的长度。
        它是 DP → 优化 → 贪心 + 二分的最好教学例子。
      </p>

      <h2>1. <M>O(n²)</M> DP</h2>
      <p>令 <M>{"f(i)"}</M> = 以 <M>a_i</M> 结尾的 LIS 长度。</p>
      <MB>{"f(i) = 1 + \\max\\{f(j) \\mid j < i,\\; a_j < a_i\\}"}</MB>
      <DualCode
        python={`def lis_n2(a):
    n = len(a)
    f = [1] * n
    for i in range(n):
        for j in range(i):
            if a[j] < a[i] and f[j] + 1 > f[i]:
                f[i] = f[j] + 1
    return max(f)
`}
        cpp={`int lisN2(vector<int>& a){
    int n = a.size(), ans = 0;
    vector<int> f(n, 1);
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < i; ++j)
            if (a[j] < a[i] && f[j] + 1 > f[i]) f[i] = f[j] + 1;
        ans = max(ans, f[i]);
    }
    return ans;
}
`}
      />

      <h2>2. <M>{"O(n\\log n)"}</M> 贪心 + 二分（patience sorting）</h2>
      <Callout kind="insight">
        维护数组 <code>tails</code>：<code>tails[k]</code> = 所有长度为 <M>{"k+1"}</M> 的递增子序列中，<strong>末尾值最小</strong>的那个。
        <ul className="list-disc pl-5">
          <li>遇到新值 <code>x</code>：在 <code>tails</code> 中找第一个 <M>\ge x</M> 的位置，替换为 x；</li>
          <li>若 x 比所有 <code>tails</code> 中的值都大，则 append；</li>
          <li><code>tails</code> 始终递增，可二分查找。</li>
        </ul>
        最终 <code>len(tails)</code> 就是 LIS 长度 —— 但 <strong>tails 本身不是答案的子序列</strong>！
      </Callout>

      <DualCode
        python={`from bisect import bisect_left

def lis(a):
    tails = []
    for x in a:
        p = bisect_left(tails, x)          # 严格递增
        if p == len(tails): tails.append(x)
        else: tails[p] = x
    return len(tails)
`}
        cpp={`int lis(vector<int>& a){
    vector<int> tails;
    for (int x : a) {
        auto it = std::lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}
`}
      />

      <h2>3. 还原 LIS 本身</h2>
      <DualCode
        python={`from bisect import bisect_left

def lis_reconstruct(a):
    tails = []          # 长度 k 的 LIS 末尾值最小
    pos = []            # 每个 x 被插入的位置 k
    for x in a:
        p = bisect_left(tails, x)
        if p == len(tails): tails.append(x)
        else: tails[p] = x
        pos.append(p)
    # 回溯：从后往前按 pos 递减找
    target = len(tails) - 1
    result = []
    for i in range(len(a) - 1, -1, -1):
        if pos[i] == target:
            result.append(a[i]); target -= 1
    return result[::-1]

print(lis_reconstruct([10,9,2,5,3,7,101,18]))
# [2, 3, 7, 101] or [2, 5, 7, 101] etc.
`}
        cpp={`// 类似：维护 pos 数组后回溯
`}
      />

      <h2>4. LIS 与 LCS</h2>
      <Callout kind="idea">
        把 <M>a</M> 排序去重得到 <M>a'</M>，则 <M>{"\\text{LIS}(a) = \\text{LCS}(a, a')"}</M>。
        这说明 LIS 是 LCS 的<em>特殊情形</em>；因此 LCS <M>{"O(nm)"}</M> 一般不能降到 <M>{"O(n\\log n)"}</M>（否则违反 LIS 下界）。
      </Callout>

      <h2>5. 变体</h2>
      <ul>
        <li>最长非递减 → <code>bisect_right</code>；</li>
        <li>最长递减 → 把 a 反号 / 反序；</li>
        <li>最长公共递增子序列 (LCIS)：<M>{"O(nm)"}</M>；</li>
        <li>俄罗斯套娃信封 (LeetCode 354)：二维 LIS，先按 w 升序、h 降序后求 h 的 LIS；</li>
        <li>最少不相交链覆盖 = LIS（Dilworth 定理）。</li>
      </ul>
    </ChapterLayout>
  );
}
