import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import ClosestPairViz from "@/components/viz/ClosestPairViz";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="closest-pair">
      <h1>最近点对 · Closest Pair of Points</h1>
      <p>
        给定平面上 <M>n</M> 个点，找出距离最近的一对。朴素枚举 <M>{"O(n^2)"}</M>。
        分治可压到 <M>{"O(n\\log n)"}</M> —— 它是分治&ldquo;跨界合并&rdquo;最漂亮的样板。
      </p>

      <h2>1. 第一性原理：跨界合并是难点</h2>
      <Callout kind="insight">
        把点按 x 切成两半分别递归得到左最近距 <M>d_L</M>、右最近距 <M>d_R</M>；令 <M>d=\min(d_L,d_R)</M>。
        <strong>真正可能更小的对</strong>只能横跨左右两半，且必定落在 <strong>宽度 2d</strong> 的垂直条带里。
        剩下要快的就是条带内扫描。
      </Callout>

      <h2>2. 算法</h2>
      <ol>
        <li>把所有点按 x 坐标排序（预处理 <M>{"O(n\\log n)"}</M>）；</li>
        <li>分治：<code>closest(L, R)</code> 把点平均分到左右；</li>
        <li>递归得两侧最小距 <M>d</M>；</li>
        <li>把位于 <M>|x - x_{"mid"}| &lt; d</M> 的点收集到条带，按 y 排序；</li>
        <li>对条带每个点，只与 y 距离内的<strong>后 6 个</strong>点比较；</li>
        <li>回传最终最小距。</li>
      </ol>

      <h2>3. 交互可视化</h2>
      <ClosestPairViz />

      <h2>4. 为什么只查 6 个点？（鸽巢原理）</h2>
      <Callout kind="proof" title="条带内比较数的几何上界">
        假设条带宽为 2d。考虑点 <M>p</M> 与其后续点 <M>q</M>，若 <M>|y_q - y_p| \ge d</M> 必可跳出。
        所以潜在 <M>q</M> 位于 <M>p</M> 向上的 <M>2d \times d</M> 矩形里。
        把这个矩形分成 <strong>6 个</strong> <M>{"(d/2)\\times(2d/3)"}</M> 的方块（实际常说 8 个 <M>d/2</M> 方块，PPT 取 6 个大块）。
        每块内两点距离 <M>\le d\cdot\sqrt{"(1/4+1/9)"} &lt; d</M>；若两点都属同一块则矛盾 —— 故每块至多一个点。
        所以 <M>p</M> 最多需与后面 <strong>6</strong> 个点比较。
      </Callout>

      <h2>5. 代码</h2>
      <DualCode
        title="Closest Pair"
        python={`import math

def closest_pair(points):
    pts = sorted(points)                      # 按 x 排好
    def rec(P):
        n = len(P)
        if n <= 3:
            return min(
                (math.hypot(P[i][0]-P[j][0], P[i][1]-P[j][1]),
                 P[i], P[j])
                for i in range(n) for j in range(i+1, n)
            )
        mid = n // 2
        midx = P[mid][0]
        dl = rec(P[:mid]); dr = rec(P[mid:])
        d, p1, p2 = dl if dl[0] <= dr[0] else dr
        strip = sorted([p for p in P if abs(p[0]-midx) < d], key=lambda p: p[1])
        for i in range(len(strip)):
            j = i + 1
            while j < len(strip) and strip[j][1] - strip[i][1] < d:
                dd = math.hypot(strip[i][0]-strip[j][0], strip[i][1]-strip[j][1])
                if dd < d: d, p1, p2 = dd, strip[i], strip[j]
                j += 1
        return d, p1, p2

    return rec(pts)

print(closest_pair([(0,0),(1,1),(3,3),(7,5),(8,1)]))
`}
        cpp={`struct P { double x, y; };

double dist(P a, P b){ return std::hypot(a.x-b.x, a.y-b.y); }

double rec(vector<P>& Px, vector<P>& Py){
    int n = Px.size();
    if (n <= 3) {
        double d = 1e18;
        for (int i=0;i<n;i++) for(int j=i+1;j<n;j++)
            d = std::min(d, dist(Px[i], Px[j]));
        return d;
    }
    int mid = n/2; double midx = Px[mid].x;
    vector<P> LX(Px.begin(), Px.begin()+mid), RX(Px.begin()+mid, Px.end());
    vector<P> LY, RY;
    for (auto& p : Py) (p.x < midx ? LY : RY).push_back(p);
    double d = std::min(rec(LX, LY), rec(RX, RY));
    vector<P> strip;
    for (auto& p : Py) if (std::abs(p.x-midx) < d) strip.push_back(p);
    for (int i = 0; i < (int)strip.size(); ++i)
        for (int j = i+1; j < (int)strip.size() && strip[j].y-strip[i].y < d; ++j)
            d = std::min(d, dist(strip[i], strip[j]));
    return d;
}
`}
      />

      <h2>6. 复杂度</h2>
      <MB>{"T(n) = 2T(n/2) + O(n) \\;\\Rightarrow\\; T(n) = \\Theta(n\\log n)"}</MB>
      <p>
        若每层都重新对 y 排序，会多一个 log 因子成 <M>{"O(n\\log^2 n)"}</M>；预排序 + &ldquo;两指针归并&rdquo;式维护 y 序，可保证 <M>O(n)</M> 每层。
      </p>

      <h2>7. 变体</h2>
      <ul>
        <li><strong>最近点对在线维护</strong>（动态加点）：可用 kd-tree 或网格法，<M>O(\log n)</M> 均摊；</li>
        <li><strong>最远点对</strong>：旋转卡壳 + 凸包，<M>{"O(n\\log n)"}</M>；</li>
        <li><strong>高维</strong>：维数 <M>d</M> 时条带参数会变化，一般 <M>{"O(n\\log n\\cdot c^d)"}</M>，<em>维度诅咒</em>。</li>
      </ul>

      <Callout kind="note">
        Princeton 的 Kleinberg-Tardos 教材第 5 章把&ldquo;最近点对&rdquo;作为 D&C 范式的旗舰例子。
        它体现了设计分治算法时最重要的技巧：<strong>让合并阶段重用&ldquo;子问题已经算好的信息&rdquo;</strong>（如本题的 y 序）。
      </Callout>
    </ChapterLayout>
  );
}
