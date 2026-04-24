import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import KnapsackViz from "@/components/viz/KnapsackViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="knapsack">
      <h1>0/1 背包问题</h1>

      <p>
        <strong>问题</strong>：<M>n</M> 个物品，第 <M>i</M> 个重 <M>w_i</M>、值 <M>v_i</M>；背包容量 <M>C</M>。
        每件物品只能选或不选（不可分割），求可装下的最大价值。
      </p>

      <Callout kind="insight" title="为什么这题这么重要？">
        0/1 背包是所有&ldquo;选 vs 不选&rdquo;类 DP 的原型：子集和、数字划分、硬币问题、抽卡最优策略……
        理解它的推导，这一家族秒变同构题。
      </Callout>

      <h2>1. 最优子结构</h2>
      <Callout kind="proof">
        若 <M>{"(x_1,\\dots,x_n)"}</M> 是最优解，考虑去掉第 1 件物品后剩下的子问题 <em>容量 = <M>{"C - w_1 x_1"}</M>，物品 {"{2..n}"}</em>。
        它的最优解就是 <M>{"(x_2,\\dots,x_n)"}</M>；否则可剪切粘贴得到更优的原解，矛盾。
      </Callout>

      <h2>2. 状态与转移</h2>
      <p>令 <M>{"f(i, c)"}</M> = 前 i 件物品、容量 c 下的最大价值。</p>
      <MB>{"f(i, c) = \\begin{cases}0 & i=0 \\\\ f(i-1, c) & c < w_i \\\\ \\max\\{f(i-1, c),\\, f(i-1, c - w_i) + v_i\\} & c \\ge w_i\\end{cases}"}</MB>
      <p>
        两种选择：<em>不拿第 i 件</em>（继承 f(i-1, c)）；<em>拿第 i 件</em>（前 i-1 件用 <M>{"c - w_i"}</M> 容量装最优，再加 <M>v_i</M>）。
      </p>

      <h2>3. 交互可视化</h2>
      <KnapsackViz />

      <h2>4. 基础实现</h2>
      <DualCode
        title="0/1 Knapsack"
        python={`def knapsack_2d(w, v, C):
    n = len(w)
    f = [[0]*(C+1) for _ in range(n+1)]
    for i in range(1, n+1):
        for c in range(C+1):
            f[i][c] = f[i-1][c]
            if w[i-1] <= c:
                f[i][c] = max(f[i][c], f[i-1][c-w[i-1]] + v[i-1])
    # 还原方案
    chosen = []
    c = C
    for i in range(n, 0, -1):
        if f[i][c] != f[i-1][c]:
            chosen.append(i-1); c -= w[i-1]
    return f[n][C], chosen[::-1]
`}
        cpp={`int knapsack(vector<int>& w, vector<int>& v, int C){
    int n = w.size();
    vector<vector<int>> f(n+1, vector<int>(C+1, 0));
    for (int i = 1; i <= n; ++i)
        for (int c = 0; c <= C; ++c) {
            f[i][c] = f[i-1][c];
            if (c >= w[i-1])
                f[i][c] = max(f[i][c], f[i-1][c-w[i-1]] + v[i-1]);
        }
    return f[n][C];
}
`}
      />

      <h2>5. 空间压缩：滚动一维</h2>
      <Callout kind="idea" title="为什么要倒序？">
        二维转一维时，<M>{"f[c] = \\max(f[c], f[c-w_i]+v_i)"}</M>。
        <strong>从大到小遍历 c</strong>保证 <code>{"f[c - w_i]"}</code> 仍然是 i-1 层的值 —— 否则会把&ldquo;当前物品&rdquo;重复选（变成完全背包）。
      </Callout>
      <DualCode
        title="1D rolling"
        python={`def knapsack_1d(w, v, C):
    n = len(w)
    f = [0] * (C + 1)
    for i in range(n):
        for c in range(C, w[i] - 1, -1):      # 倒序！
            f[c] = max(f[c], f[c - w[i]] + v[i])
    return f[C]
`}
        cpp={`int knapsack1D(vector<int>& w, vector<int>& v, int C){
    vector<int> f(C+1, 0);
    for (int i = 0; i < (int)w.size(); ++i)
        for (int c = C; c >= w[i]; --c)
            f[c] = max(f[c], f[c-w[i]] + v[i]);
    return f[C];
}
`}
      />

      <h2>6. 复杂度</h2>
      <MB>{"T = O(nC),\\quad S = O(C)"}</MB>
      <Callout kind="warn" title="伪多项式！">
        <M>nC</M> 不是多项式于输入位数：若 C 用二进制存，需要 <M>O(\log C)</M> 位，但算法耗时正比于 C 本身。
        <strong>0/1 背包是 NP-hard 的弱伪多项式算法</strong>（第 8 章、第 9 章再讲近似）。
      </Callout>

      <h2>7. 完全背包 vs 多重背包</h2>
      <table>
        <thead><tr><th>问题</th><th>每物品</th><th>一维遍历方向</th></tr></thead>
        <tbody>
          <tr><td>0/1 背包</td><td>选 0 或 1 次</td><td><strong>倒序</strong> c</td></tr>
          <tr><td>完全背包</td><td>选任意次</td><td><strong>正序</strong> c</td></tr>
          <tr><td>多重背包</td><td>最多 <M>s_i</M> 次</td><td>二进制拆分，转为 0/1 背包</td></tr>
        </tbody>
      </table>

      <h2>8. 近似算法预告</h2>
      <Callout kind="insight">
        因为 0/1 背包是 NP-hard，若 <M>C</M> 很大可用 <strong>FPTAS</strong>：对价值做舍入，
        得到 <M>(1-\varepsilon)</M> 近似解，复杂度 <M>{"O(n^3 / \\varepsilon)"}</M>。第 9 章展开。
      </Callout>

      <h2>9. 家族题目</h2>
      <ul>
        <li>子集和 (Subset Sum)；数字划分 (Partition)；目标和 (Target Sum)；</li>
        <li>零钱兑换 I/II（完全 / 多重）；</li>
        <li>双 01 背包（重量 + 数量双约束）；</li>
        <li>分组背包（每组至多选一）；</li>
        <li>二维费用背包（重量 + 体积）。</li>
      </ul>

      <LCBox chapter="04-dynamic-programming" topic="knapsack" />
    </ChapterLayout>
  );
}
