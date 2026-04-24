import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("12-search")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 12 章 · 搜索：回溯 / 分支限界 / 启发式</h1>

      <p>
        NP-hard 问题的&ldquo;实用版&rdquo;解法：不保证多项式时间，但常常能在合理时间里找到可行甚至最优解。
        核心技巧：<strong>合理构造搜索树 + 剪枝</strong>。
      </p>

      <h2>1. 回溯法 (Backtracking)</h2>
      <p>
        系统地遍历解空间树，每到一个结点判断是否可行：不可行则剪枝回退，叶子即候选解。
      </p>

      <h3>1.1 模板</h3>
      <DualCode
        python={`def backtrack(state):
    if is_solution(state):
        record(state); return
    for choice in choices(state):
        if feasible(state, choice):
            apply(state, choice)
            backtrack(state)
            undo(state, choice)
`}
        cpp={`void backtrack(State& s){
    if (isSolution(s)) { record(s); return; }
    for (auto& c : choices(s))
        if (feasible(s, c)) {
            apply(s, c); backtrack(s); undo(s, c);
        }
}
`}
      />

      <h3>1.2 N 皇后、数独、子集枚举</h3>
      <ul>
        <li>N 皇后：剪枝 = 列 / 对角线冲突检查；可用 bitset 加速；</li>
        <li>数独：MRV 启发式（先填候选最少的格子）；</li>
        <li>子集和 / 全排列 / 组合求和：标准回溯。</li>
      </ul>

      <h2>2. 分支限界 (Branch &amp; Bound)</h2>
      <p>
        用于<strong>最优化</strong>问题。在每个分支上维护&ldquo;上界 / 下界&rdquo;：若当前节点的界已比当前最佳解差，直接剪枝。
      </p>

      <Callout kind="idea" title="TSP 的分支限界">
        对每个节点维护&ldquo;当前已走路径 + 剩余点 MST / 贪心下界&rdquo;。实验室级 n ≤ 50 可解。
      </Callout>

      <h2>3. 搜索策略</h2>
      <ul>
        <li><strong>DFS</strong>：空间 O(depth)，适合解紧在深处；</li>
        <li><strong>BFS</strong>：找最短路径步数；空间大；</li>
        <li><strong>IDDFS</strong>：迭代加深，空间 O(depth)，时间 O(b^d)，兼顾；</li>
        <li><strong>双向 BFS</strong>：从起点、终点各自扩展，复杂度开方；</li>
        <li><strong>A*</strong>：Dijkstra + 启发式 h(n)，consistent 保证最优；</li>
        <li><strong>IDA*</strong>：A* + 迭代加深。</li>
      </ul>

      <h2>4. 启发式函数 (Heuristic)</h2>
      <ul>
        <li><strong>Admissible</strong>：<M>{"h(n) \\le h^*(n)"}</M>（永不高估）；</li>
        <li><strong>Consistent</strong>：<M>{"h(n) \\le c(n, n') + h(n')"}</M>；</li>
        <li>八数码：曼哈顿距离；走迷宫：欧氏距离；RushHour：&ldquo;阻塞车数+1&rdquo;。</li>
      </ul>

      <h2>5. 元启发式 (Metaheuristic)</h2>
      <ul>
        <li><strong>模拟退火</strong>：随机游走，允许偶尔接受变差的解，概率 <M>{"e^{-\\Delta E/T}"}</M>；</li>
        <li><strong>遗传算法</strong>：&ldquo;选择 / 交叉 / 变异&rdquo;；</li>
        <li><strong>禁忌搜索</strong>：局部搜索 + 禁忌表防回头；</li>
        <li><strong>蚁群算法</strong>：信息素 + 概率选择。</li>
      </ul>
      <Callout kind="warn">
        元启发式没有证明的近似比，但在<strong>黑盒优化</strong>（超参数、调度、VLSI 布线）里是必备工具。
      </Callout>

      <h2>6. 剪枝技巧总览</h2>
      <ul>
        <li><strong>可行性剪枝</strong>：不满足约束直接 return；</li>
        <li><strong>最优性剪枝</strong>：当前上界 ≤ 全局最优可 return；</li>
        <li><strong>对称性剪枝</strong>：N 皇后只搜索前半列；</li>
        <li><strong>记忆化</strong>：重复子状态缓存（此时回溯变成 DP）。</li>
      </ul>

      <h2>7. 8 数码 A* 示例</h2>
      <DualCode
        python={`import heapq

def a_star_8puzzle(start, goal):
    def h(s):
        return sum(abs(i//3 - g//3) + abs(i%3 - g%3)
                   for i, v in enumerate(s) if v != 0
                   for g in [goal.index(v)])
    pq = [(h(start), 0, start, [])]
    seen = {start}
    while pq:
        f, g, s, path = heapq.heappop(pq)
        if s == goal: return path
        z = s.index(0); r, c = z // 3, z % 3
        for dr, dc in [(-1,0),(1,0),(0,-1),(0,1)]:
            nr, nc = r+dr, c+dc
            if 0 <= nr < 3 and 0 <= nc < 3:
                n = z + dr*3 + dc
                lst = list(s); lst[z], lst[n] = lst[n], lst[z]
                ns = tuple(lst)
                if ns not in seen:
                    seen.add(ns)
                    heapq.heappush(pq, (g + 1 + h(ns), g + 1, ns, path + [ns]))
`}
        cpp={`// 标准 priority_queue + unordered_set<string>
`}
      />

      <h2>8. 应用</h2>
      <ul>
        <li>SAT Solver 都是回溯 + DPLL + 单位传播；</li>
        <li>AI 棋类：极大极小 + α-β 剪枝；</li>
        <li>智能导航：A* + 地图网格；</li>
        <li>生物信息：序列比对的带搜索。</li>
      </ul>

      <Callout kind="note">
        <strong>推荐课程与教材</strong>：
        <ul className="list-disc pl-5 mt-1">
          <li><em>Berkeley CS188 Intro to AI</em>：Lec 2-6 专题讲 BFS/DFS/UCS/A*/CSP/局部搜索，有配套 PyMan 编程项目，搜索动画体验极佳；</li>
          <li><em>Russell &amp; Norvig</em> <em>Artificial Intelligence: A Modern Approach</em>（AIMA）第 3-6 章：搜索算法最完整的教科书；</li>
          <li><em>Stanford CS221</em>：AI 视角下的搜索 + 对抗 + MDP；</li>
          <li><em>MIT 6.006</em> Lec 13「Weighted Shortest Paths」把 Dijkstra / A* 统一为松弛法。</li>
        </ul>
      </Callout>
    </ChapterLayout>
  );
}
