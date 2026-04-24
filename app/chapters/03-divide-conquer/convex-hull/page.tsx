import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("03-divide-conquer")!;
  return (
    <ChapterLayout chapter={chapter} current="convex-hull">
      <h1>凸包 · Convex Hull</h1>
      <p>
        给定平面 <M>n</M> 个点，求能包含所有点的最小凸多边形。几何算法的&ldquo;Hello World&rdquo;，
        每门算法课必讲。本节介绍两条路线：<strong>Graham Scan</strong>（摊还 <M>{"O(n\\log n)"}</M>）
        和<strong>分治法</strong>。
      </p>

      <h2>1. 基本工具：向量叉乘</h2>
      <MB>{"(\\vec{AB}) \\times (\\vec{AC}) = (B_x-A_x)(C_y-A_y) - (B_y-A_y)(C_x-A_x)"}</MB>
      <p>
        若叉积 &gt; 0，则 A→B→C 是<strong>左转</strong>（逆时针）；&lt; 0 是右转；= 0 共线。凸包构造的核心比较手段。
      </p>

      <h2>2. Graham Scan</h2>
      <ol>
        <li>找到最下最左点 <M>p_0</M>（必在凸包上）；</li>
        <li>其余点按与 <M>p_0</M> 的极角逆时针排序（<M>{"O(n\\log n)"}</M>）；</li>
        <li>依次处理排好序的点，维护一个栈：
          <ul>
            <li>当栈顶两点和新点形成&ldquo;非左转&rdquo;（右转或共线），弹出栈顶；</li>
            <li>然后把新点压栈；</li>
          </ul>
        </li>
        <li>扫描结束，栈中即凸包。</li>
      </ol>

      <Callout kind="proof" title="O(n) 扫描摊还分析">
        每个点<strong>最多入栈一次、出栈一次</strong>，总操作 <M>\le 2n = O(n)</M>。加上排序 <M>{"O(n\\log n)"}</M> 支配。
        这是第 06 章&ldquo;摊还分析&rdquo;的经典例子（聚合法）。
      </Callout>

      <h2>3. 代码</h2>
      <DualCode
        title="Graham Scan"
        python={`def cross(O, A, B):
    return (A[0]-O[0])*(B[1]-O[1]) - (A[1]-O[1])*(B[0]-O[0])

def convex_hull(points):
    pts = sorted(points)    # 按 (x, y) 排
    # 下凸壳
    lower = []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    # 上凸壳
    upper = []
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]     # 首尾相接去重
`}
        cpp={`typedef long long ll;
ll cross(pair<ll,ll> O, pair<ll,ll> A, pair<ll,ll> B){
    return (A.first-O.first)*(B.second-O.second)
         - (A.second-O.second)*(B.first-O.first);
}

vector<pair<ll,ll>> hull(vector<pair<ll,ll>> pts){
    sort(pts.begin(), pts.end());
    vector<pair<ll,ll>> h;
    for (auto& p : pts) {
        while (h.size() >= 2 && cross(h[h.size()-2], h.back(), p) <= 0) h.pop_back();
        h.push_back(p);
    }
    int lower = h.size() + 1;
    for (int i = pts.size() - 2; i >= 0; --i) {
        auto& p = pts[i];
        while ((int)h.size() >= lower && cross(h[h.size()-2], h.back(), p) <= 0) h.pop_back();
        h.push_back(p);
    }
    h.pop_back();
    return h;
}
`}
      />

      <h2>4. 分治法 (QuickHull 风格)</h2>
      <ol>
        <li>取最左点 <M>p_{"L"}</M> 和最右点 <M>p_{"R"}</M>（必在凸包上）；</li>
        <li>直线 <M>{"p_L p_R"}</M> 将点集划分为上、下两部分；</li>
        <li>对上半：找距该直线最远的点 <M>b</M>（若存在），分别对 <M>{"p_L b"}</M> 右侧和 <M>{"b p_R"}</M> 右侧递归；</li>
        <li>下半同理。</li>
      </ol>

      <MB>{"T(n) = 2T(n/2) + O(n) \\;\\Rightarrow\\; T(n) = \\Theta(n\\log n) \\;\\; (\\text{平均})"}</MB>
      <p>
        最坏 <M>{"O(n^2)"}</M>（如所有点共线或退化），与快排类似。可用随机旋转缓解。
      </p>

      <h2>5. 其他算法对比</h2>
      <table>
        <thead><tr><th>算法</th><th>时间</th><th>备注</th></tr></thead>
        <tbody>
          <tr><td>Jarvis 步进 (Gift Wrap)</td><td><M>O(nh)</M></td><td>h 为凸包点数，h 小时很快</td></tr>
          <tr><td>Graham 扫描</td><td><M>{"O(n\\log n)"}</M></td><td>排序主导，稳定</td></tr>
          <tr><td>Andrew 单调链</td><td><M>{"O(n\\log n)"}</M></td><td>Graham 的简化版，最常用</td></tr>
          <tr><td>Chan&apos;s Algorithm</td><td><M>{"O(n\\log h)"}</M></td><td>理论最优输出敏感</td></tr>
          <tr><td>QuickHull</td><td>平均 <M>{"O(n\\log n)"}</M>，最坏 <M>{"O(n^2)"}</M></td><td>D&C 风格</td></tr>
        </tbody>
      </table>

      <Callout kind="note">
        MIT 6.046 Lecture 3 把&ldquo;凸包分治&rdquo;作为分治例子的&ldquo;教学点&rdquo;，
        它展示了：<strong>合并两个凸包需要找&ldquo;公切线&rdquo;</strong> —— 另一个 <M>O(n)</M> 扫描问题。
      </Callout>
    </ChapterLayout>
  );
}
