import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("04-dynamic-programming")!;
  return (
    <ChapterLayout chapter={chapter} current="rod-cutting">
      <h1>钢条切割 · Rod Cutting</h1>

      <p>
        这是 CLRS 选作 DP 第一个例子的&ldquo;小题目&rdquo;，但它把 DP 的&ldquo;骨架&rdquo;讲得极清晰。
        入门 DP 建议<strong>手推一遍</strong>。
      </p>

      <h2>1. 问题</h2>
      <p>
        一根长 <M>n</M> 英寸的钢条，价格表 <M>{"p_1, p_2, \\dots, p_n"}</M>。切成若干段（每段长度为正整数），使总收益最大。
      </p>
      <table>
        <thead><tr><th>长度</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr></thead>
        <tbody><tr><th>价格</th><td>1</td><td>5</td><td>8</td><td>9</td><td>10</td><td>17</td><td>17</td><td>20</td></tr></tbody>
      </table>

      <h2>2. 朴素递归（指数爆炸）</h2>
      <p>令 <M>{"r(n)"}</M> = 长度为 n 的最大收益。枚举&ldquo;第一段切多长&rdquo;：</p>
      <MB>{"r(n) = \\max_{1 \\le i \\le n} \\{ p_i + r(n-i) \\},\\quad r(0)=0"}</MB>
      <Callout kind="insight" title="子问题独立吗？">
        切成两半后，两半的最优收益相加 = 整体在此切点的最优收益 —— 最优子结构成立。
        子问题重叠：<code>r(4)</code> 被 <code>r(5), r(6), ...</code> 反复需要。
      </Callout>

      <h2>3. 记忆化版本</h2>
      <DualCode
        python={`def cut(p, n, memo=None):
    if memo is None: memo = {}
    if n == 0: return 0
    if n in memo: return memo[n]
    best = 0
    for i in range(1, n + 1):
        best = max(best, p[i] + cut(p, n - i, memo))
    memo[n] = best
    return best
`}
        cpp={`int cut(vector<int>& p, int n, vector<int>& memo){
    if (n == 0) return 0;
    if (memo[n] >= 0) return memo[n];
    int best = 0;
    for (int i = 1; i <= n; ++i)
        best = std::max(best, p[i] + cut(p, n - i, memo));
    return memo[n] = best;
}
`}
      />

      <h2>4. 自底向上 DP + 还原方案</h2>
      <DualCode
        python={`def cut_bottom_up(p, n):
    r = [0] * (n + 1)
    s = [0] * (n + 1)    # s[j] 记最优切法首段长度
    for j in range(1, n + 1):
        best = -1
        for i in range(1, j + 1):
            if p[i] + r[j - i] > best:
                best = p[i] + r[j - i]
                s[j] = i
        r[j] = best
    # 还原切法
    cuts, length = [], n
    while length > 0:
        cuts.append(s[length])
        length -= s[length]
    return r[n], cuts

p = [0, 1, 5, 8, 9, 10, 17, 17, 20]
print(cut_bottom_up(p, 8))  # (22, [2, 6])
`}
        cpp={`pair<int, vector<int>> rodCut(vector<int>& p, int n){
    vector<int> r(n + 1, 0), s(n + 1, 0);
    for (int j = 1; j <= n; ++j) {
        int best = INT_MIN;
        for (int i = 1; i <= j; ++i)
            if (p[i] + r[j-i] > best) { best = p[i] + r[j-i]; s[j] = i; }
        r[j] = best;
    }
    vector<int> cuts;
    int len = n;
    while (len > 0) { cuts.push_back(s[len]); len -= s[len]; }
    return {r[n], cuts};
}
`}
      />

      <h2>5. 复杂度</h2>
      <p>状态数 <M>n+1</M>，每状态枚举 <M>n</M> 个切点，<M>{"\\Theta(n^2)"}</M>。</p>

      <h2>6. 手推表格（<M>n=8</M>）</h2>
      <table>
        <thead><tr><th>j</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr></thead>
        <tbody>
          <tr><th>r[j]</th><td>0</td><td>1</td><td>5</td><td>8</td><td>10</td><td>13</td><td>17</td><td>18</td><td>22</td></tr>
          <tr><th>s[j]</th><td>-</td><td>1</td><td>2</td><td>3</td><td>2</td><td>2</td><td>6</td><td>1</td><td>2</td></tr>
        </tbody>
      </table>
      <p>读取答案：<M>{"r[8] = 22"}</M>，切法为 <code>s[8]=2 ⇒ s[6]=6 ⇒ s[0]=stop</code>，即切成 2 段 + 6 段。</p>

      <Callout kind="note">
        钢条切割之所以是 DP 入门题：
        <ul className="list-disc pl-5 mt-1">
          <li>状态极简（一维）；</li>
          <li>转移直观（枚举切点）；</li>
          <li>可还原方案（辅助数组 <code>s</code>）。</li>
        </ul>
        后续所有 DP 都是它的&ldquo;升级版&rdquo;：状态多一维、转移多一层、还原多一步。
      </Callout>
    </ChapterLayout>
  );
}
