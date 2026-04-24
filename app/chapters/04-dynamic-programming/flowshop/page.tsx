import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="flowshop">
      <h1>流水作业调度 · Johnson 不等式</h1>

      <p>
        这一节有个罕见的乐趣：<strong>我们会目睹一个 DP 被&ldquo;发现&rdquo;成贪心</strong>。
        通过 Johnson 不等式，指数级 DP 转化为 <M>{"O(n\\log n)"}</M> 的贪心排序。这是算法设计的高光时刻。
      </p>

      <h2>1. 问题</h2>
      <p>
        n 个作业在 2 台机器 M1 和 M2 上流水加工。作业 i 先在 M1 上花 <M>a_i</M>，再在 M2 上花 <M>b_i</M>。
        同一时刻每台机器只能做一个作业。求使所有作业全部完成时间最短的调度顺序。
      </p>

      <Callout kind="insight" title="两个观察（让问题可解）">
        <ul className="list-disc pl-5">
          <li><strong>观察 1</strong>：一定存在最优调度使 M1 不间断加工，因为 M1 的空闲毫无用处；</li>
          <li><strong>观察 2</strong>：一定存在最优调度让 M1 和 M2 上的作业顺序<em>完全相同</em>。反证：若不同，交换 M2 上相邻两作业，不会让完成时间变差。</li>
        </ul>
      </Callout>

      <h2>2. DP 公式（指数级）</h2>
      <p>令 <M>T(S, t)</M> = 处理作业集 <M>S</M>、M2 等待时间为 <M>t</M> 的最短总时间。</p>
      <MB>{"T(S, t) = \\min_{i \\in S}\\{a_i + T(S - \\{i\\}, b_i + \\max(t - a_i, 0))\\}"}</MB>
      <MB>{"T(\\emptyset, t) = t"}</MB>
      <p>子集有 <M>2^n</M>，每个状态枚举 n 个选项 —— <strong>O(2^n · n)</strong>。</p>

      <h2>3. 把 DP 变成贪心 (Johnson 1954)</h2>
      <Callout kind="proof" title="交换论证：相邻对分析">
        设最优顺序中某两相邻作业为 <M>i, j</M>（<M>i</M> 先）。代入 DP 展开：
        <MB>{"T_{ij}(S,t) = a_i + a_j + T(S-\\{i,j\\},\\; t_{ij})"}</MB>
        <MB>{"t_{ij} = b_j + b_i - a_i - a_j + \\max(t,\\; a_i+a_j-b_i,\\; a_i)"}</MB>
        对称得到 <M>t_{"{ji}"}</M>。比较可知：
        <MB>{"t_{ij} \\le t_{ji} \\;\\iff\\; \\max(a_i + a_j - b_i, a_i) \\le \\max(a_i + a_j - b_j, a_j)"}</MB>
        <MB>{"\\iff \\min(b_i, a_j) \\ge \\min(b_j, a_i)"}</MB>
      </Callout>

      <h2>4. Johnson 排序规则</h2>
      <Callout kind="insight">
        最优顺序满足：对相邻作业 <M>i, j</M>，<M>{"\\min(b_i, a_j) \\ge \\min(b_j, a_i)"}</M>。
        <p className="mt-1">等价实现：</p>
        <ol className="list-decimal pl-5">
          <li>把所有作业按 <code>min(a_i, b_i)</code> 升序分组；</li>
          <li>若最小值来自 <M>a_i</M>：放队头；若来自 <M>b_i</M>：放队尾；</li>
          <li>顺次安排即为最优。</li>
        </ol>
      </Callout>

      <h2>5. 代码</h2>
      <DualCode
        title="Johnson's Algorithm"
        python={`def johnson(a, b):
    n = len(a)
    jobs = list(range(n))
    left, right = [], []
    # 按 min(a_i, b_i) 升序
    jobs.sort(key=lambda i: min(a[i], b[i]))
    for i in jobs:
        if a[i] <= b[i]: left.append(i)    # M1 上更快 → 前置
        else: right.append(i)              # M2 上更快 → 后置
    right.reverse()
    order = left + right
    # 计算总完成时间
    t1 = t2 = 0
    for i in order:
        t1 += a[i]
        t2 = max(t2, t1) + b[i]
    return order, t2

# CLRS 示例
order, t = johnson([5,12,4,8], [6,2,14,7])
print(order, t)   # [2, 0, 3, 1] 总时间 30
`}
        cpp={`pair<vector<int>, int> johnson(vector<int>& a, vector<int>& b){
    int n = a.size();
    vector<int> jobs(n); iota(jobs.begin(), jobs.end(), 0);
    sort(jobs.begin(), jobs.end(), [&](int x, int y){
        return min(a[x], b[x]) < min(a[y], b[y]);
    });
    vector<int> L, R;
    for (int i : jobs) (a[i] <= b[i] ? L : R).push_back(i);
    reverse(R.begin(), R.end());
    vector<int> ord = L; for (int i : R) ord.push_back(i);
    int t1 = 0, t2 = 0;
    for (int i : ord) { t1 += a[i]; t2 = max(t2, t1) + b[i]; }
    return {ord, t2};
}
`}
      />

      <h2>6. 复杂度</h2>
      <p>只靠一次排序，<M>{"O(n\\log n)"}</M>。从 <M>{"2^n \\cdot n"}</M> 到 <M>{"n\\log n"}</M>，结构发现的力量。</p>

      <h2>7. 教学价值</h2>
      <Callout kind="note">
        流水作业调度告诉我们：<strong>并不是所有适用 DP 的问题都只能 DP</strong>。
        当你能证明&ldquo;相邻元素交换不会变差&rdquo;的偏序时，就能把 DP 替换成贪心 —— 这正是下一章&ldquo;贪心&rdquo;常用的证明手段（交换论证）。
      </Callout>

      <h2>8. 延伸</h2>
      <ul>
        <li>3 台及以上机器的流水作业（Johnson 3-machine special case）— 仍可特定条件下转化；</li>
        <li>一般多机调度是 <strong>NP-hard</strong>（见第 8 章）；</li>
        <li>相关拓展：任务截止 + 罚款调度（贪心 + 拟阵，下一章）。</li>
      </ul>
    </ChapterLayout>
  );
}
