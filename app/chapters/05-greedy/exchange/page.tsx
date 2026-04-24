import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="exchange">
      <h1>交换论证与反例陷阱</h1>

      <p>
        能不能贪心 —— 是&ldquo;算法题的第一道分水岭&rdquo;。本页总结最常用的&ldquo;能 vs 不能&rdquo;的判据，并给出经典反例。
      </p>

      <h2>1. 交换论证的三种姿势</h2>

      <h3>1.1 &ldquo;把贪心选的放最前&rdquo;</h3>
      <Callout kind="proof">
        用于&ldquo;选集合&rdquo;问题。证明存在最优解以贪心选择为首。
        代表：活动选择、Huffman、MST 割性质。
      </Callout>

      <h3>1.2 &ldquo;相邻对换&rdquo;</h3>
      <Callout kind="proof">
        常用于&ldquo;排顺序&rdquo;问题。证明相邻两元素如不按贪心顺序，对调不会变差。
        代表：任务调度最小 <M>{"\\sum C_i"}</M>、Johnson 两机流水线。
      </Callout>

      <h3>1.3 &ldquo;Stays ahead&rdquo;</h3>
      <Callout kind="proof">
        证贪心解在每步&ldquo;不比任何最优解落后&rdquo;。
        代表：活动选择、带截止任务调度。
      </Callout>

      <h2>2. 常见&ldquo;贪心直觉&rdquo;与成败列表</h2>
      <table>
        <thead><tr><th>问题</th><th>直觉贪心</th><th>成败</th></tr></thead>
        <tbody>
          <tr><td>分数背包</td><td>按 v/w 降序</td><td>✅ 可证</td></tr>
          <tr><td>0/1 背包</td><td>按 v/w 降序</td><td>❌ 反例（见下）</td></tr>
          <tr><td>硬币找零（1,5,10,25）</td><td>大面值优先</td><td>✅ 可证</td></tr>
          <tr><td>硬币找零（1,3,4）</td><td>大面值优先</td><td>❌ 反例：6=4+1+1 但最优 3+3</td></tr>
          <tr><td>区间覆盖最少点</td><td>按右端点升序扫描</td><td>✅</td></tr>
          <tr><td>任务截止+统一 1 单位</td><td>按罚款降序 EDF</td><td>✅ 拟阵</td></tr>
          <tr><td>多机调度最短完成</td><td>LPT (最长优先)</td><td>❌ 最坏 4/3 近似</td></tr>
          <tr><td>集合覆盖</td><td>每次选未覆盖最多的集合</td><td>❌ 不最优；但可证 ln n 近似</td></tr>
          <tr><td>最长路径</td><td>选最长边</td><td>❌ 一般图 NP-hard</td></tr>
        </tbody>
      </table>

      <h2>3. 反例练习：0/1 背包</h2>
      <p>
        物品 <M>{"(w,v)=(10,60), (20,100), (30,120)"}</M>，容量 <M>C=50</M>。
      </p>
      <ul>
        <li>按 v/w 降序：6, 5, 4。贪心取 (10,60), (20,100)，价值 160，剩余 20 容量无法再放；</li>
        <li>若还能再放 (30,120)？不行，容量不够；</li>
        <li>最优：(20,100) + (30,120) = 220。</li>
      </ul>
      <Callout kind="warn">
        <strong>贪心 160，最优 220，差 27%。</strong>所以 0/1 背包必须 DP。
      </Callout>

      <h2>4. 反例练习：硬币找零</h2>
      <p>面值 {"{1, 3, 4}"}，找 6：</p>
      <ul>
        <li>贪心：4 + 1 + 1 = 3 枚；</li>
        <li>最优：3 + 3 = 2 枚。</li>
      </ul>
      <p>何时&ldquo;大面值优先&rdquo;有效？<strong>Canonical Coin System</strong>，如 1/5/10/25（美分）。非 canonical 必须 DP。</p>

      <h2>5. 判断贪心是否可行的实操流程</h2>
      <ol>
        <li><strong>写朴素暴力 / DP 程序</strong>；</li>
        <li><strong>随机生成小样例</strong>对比贪心和暴力；</li>
        <li>若始终一致，再尝试<strong>交换论证或 stays-ahead 证明</strong>；</li>
        <li>若反例被发现，<strong>放弃贪心，改用 DP 或近似</strong>。</li>
      </ol>

      <DualCode
        title="贪心 vs 暴力对拍模板"
        python={`import random, itertools

def brute(W, V, C):
    n = len(W); best = 0
    for mask in range(1 << n):
        w = sum(W[i] for i in range(n) if mask>>i & 1)
        v = sum(V[i] for i in range(n) if mask>>i & 1)
        if w <= C: best = max(best, v)
    return best

def greedy(W, V, C):
    items = sorted(range(len(W)), key=lambda i: -V[i]/W[i])
    s = v = 0
    for i in items:
        if s + W[i] <= C: s += W[i]; v += V[i]
    return v

for _ in range(1000):
    n = random.randint(2, 6)
    W = [random.randint(1,10) for _ in range(n)]
    V = [random.randint(1,20) for _ in range(n)]
    C = random.randint(1, sum(W))
    if greedy(W,V,C) != brute(W,V,C):
        print("反例：", W, V, C, greedy(W,V,C), brute(W,V,C))
        break
`}
        cpp={`// 类似结构：贪心 vs 暴力对拍找反例
`}
      />

      <h2>6. 近似贪心</h2>
      <Callout kind="idea">
        即使贪心不精确最优，它仍可能给出可<strong>证</strong>的近似比。如：
        <ul className="list-disc pl-5 mt-1">
          <li>集合覆盖：贪心 <M>{"\\ln n"}</M>-近似（第 9 章）；</li>
          <li>多机调度：<strong>LPT</strong> 可证 <M>4/3</M>-近似；</li>
          <li>顶点覆盖：随便拿任意边的两端，<M>2</M>-近似。</li>
        </ul>
        这也是&ldquo;贪心&rdquo;在 NP-hard 问题里仍极具价值的原因。
      </Callout>

      <h2>7. 一句话心法</h2>
      <Callout kind="insight">
        贪心的&ldquo;难&rdquo;从来不在代码，而在<strong>&ldquo;我敢不敢相信它最优&rdquo;</strong>。
        学会一种严格的&ldquo;交换论证&rdquo; / &ldquo;stays-ahead&rdquo;证明范式，胜过背一百个模板。
      </Callout>
    </ChapterLayout>
  );
}
