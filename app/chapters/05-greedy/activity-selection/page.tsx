import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="activity-selection">
      <h1>活动选择 (Activity Selection)</h1>

      <p>
        <strong>问题</strong>：n 个活动 <M>{"\\{(s_i, f_i)\\}"}</M>，任一时刻只能进行一个。求最大相容活动数。
        这是贪心最经典的入门题，以一个<strong>看似不显然</strong>的排序规则展示贪心的威力。
      </p>

      <h2>1. 直觉的三种候选策略</h2>
      <ul>
        <li>A：按<strong>起始时间 s_i 升序</strong>；</li>
        <li>B：按<strong>持续时间 f_i - s_i 升序</strong>；</li>
        <li>C：按<strong>结束时间 f_i 升序</strong>。</li>
      </ul>
      <p>A、B 都有反例（同学可以自行构造）。C 正确。</p>

      <h2>2. 贪心算法</h2>
      <ol>
        <li>按结束时间 <M>f_i</M> 升序排序；</li>
        <li>选入第一个活动；</li>
        <li>依次遍历后续活动：若其起始时间 <M>{"\\ge"}</M> 已选活动的最后结束时间，就选入。</li>
      </ol>

      <h2>3. 正确性（stays ahead）</h2>
      <Callout kind="proof">
        设贪心选择 <M>{"g_1, g_2, \\dots"}</M>，任意最优解 <M>{"o_1, o_2, \\dots"}</M>。
        归纳证明 <M>{"f(g_k) \\le f(o_k)"}</M>。
        <ul className="list-disc pl-5">
          <li>k=1：贪心选了结束时间最小的 <M>g_1</M>，<M>{"f(g_1) \\le f(o_1)"}</M>；</li>
          <li>归纳：若 <M>{"f(g_k) \\le f(o_k)"}</M>，则 <M>{"o_{k+1}"}</M> 兼容 <M>g_k</M>（因为 <M>{"s(o_{k+1}) \\ge f(o_k) \\ge f(g_k)"}</M>），
            贪心将在所有兼容活动中选结束最早者 <M>{"g_{k+1}"}</M>，故 <M>{"f(g_{k+1}) \\le f(o_{k+1})"}</M>。</li>
        </ul>
        于是贪心永远&ldquo;进度领先&rdquo;，最优解有多少个贪心也至少有多少个。
      </Callout>

      <h2>4. 代码</h2>
      <DualCode
        title="Activity Selection"
        python={`def activity_selection(activities):
    # activities: list of (s, f)
    act = sorted(activities, key=lambda x: x[1])
    chosen = [act[0]]
    last_f = act[0][1]
    for s, f in act[1:]:
        if s >= last_f:
            chosen.append((s, f))
            last_f = f
    return chosen
`}
        cpp={`vector<pair<int,int>> select(vector<pair<int,int>> a){
    sort(a.begin(), a.end(), [](auto& x, auto& y){ return x.second < y.second; });
    vector<pair<int,int>> res;
    int last_f = -1;
    for (auto& [s, f] : a)
        if (s >= last_f) { res.push_back({s, f}); last_f = f; }
    return res;
}
`}
      />

      <h2>5. 复杂度</h2>
      <p><M>{"O(n \\log n)"}</M>：排序主导，扫描 <M>O(n)</M>。</p>

      <h2>6. 用 DP 也能解？</h2>
      <Callout kind="idea">
        是的。令 <M>{"c(i, j)"}</M> = 只考虑起始 &gt; <M>f_i</M>、结束 &lt; <M>s_j</M> 的活动数。
        转移 <M>{"c(i, j) = \\max_k c(i, k) + 1 + c(k, j)"}</M>，<M>{"O(n^3)"}</M>。
        贪心把它降到 <M>{"O(n\\log n)"}</M>，这是贪心相对 DP 的典型加速。
      </Callout>

      <h2>7. 变体练习</h2>
      <ul>
        <li><strong>最少会议室</strong> (LeetCode 253)：同时&ldquo;活跃&rdquo;活动数的最大值。用事件排序 + 计数；</li>
        <li><strong>带权区间调度</strong>：每活动带收益，求总收益最大。此时贪心失效（反例），需 DP <M>{"O(n\\log n)"}</M>（二分找上一个不重叠）；</li>
        <li><strong>需求可分裂</strong>：贪心按结束早选，并拒绝时间冲突者；</li>
        <li><strong>多机调度</strong>：k 台机器，贪心仍可（按结束时间 + 优先队列找最早空闲）。</li>
      </ul>

      <LCBox chapter="05-greedy" topic="activity-selection" />
    </ChapterLayout>
  );
}
