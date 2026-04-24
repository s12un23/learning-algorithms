import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("11-online")!;
  return (
    <ChapterLayout chapter={chapter}>
      <h1>第 11 章 · 在线算法</h1>

      <p>
        离线算法：所有输入一次性给你；在线算法：输入一个个来，每来一个必须立即做决策，无法回看未来。
        代表场景：缓存页面置换、任务分配、滑雪租赁。
      </p>

      <h2>1. 竞争比 (Competitive Ratio)</h2>
      <MB>{"\\text{CR}(\\text{ALG}) = \\sup_{\\sigma}\\,\\frac{\\text{ALG}(\\sigma)}{\\text{OPT}(\\sigma)}"}</MB>
      <p>
        ALG 是在线算法的代价，OPT 是离线最优（知道全部未来）。若 CR ≤ c，称算法 c-竞争。
      </p>

      <h2>2. 对抗性分析 (Adversary Analysis)</h2>
      <p>
        假设&ldquo;对手&rdquo;根据你每步决策构造最坏输入。这是证明 CR 下界的经典技巧。
      </p>

      <h2>3. 经典问题 1：Ski Rental (滑雪租赁)</h2>
      <p>
        每天租 <M>1</M> 元，买断 <M>B</M> 元（以后免费）。不知道会滑几天。
      </p>
      <ul>
        <li><strong>Break-Even 策略</strong>：前 B-1 天租，第 B 天买。CR = <M>{"2 - 1/B"}</M>（近乎 2）；</li>
        <li>可证这是<strong>最优确定性算法</strong>；</li>
        <li>随机化可降到 <M>{"e/(e-1) \\approx 1.58"}</M>。</li>
      </ul>

      <h2>4. 经典问题 2：Paging / Cache</h2>
      <p>k 页缓存，请求序列来临，miss 时要踢出一页。目标：miss 次数最少。</p>
      <table>
        <thead><tr><th>策略</th><th>CR</th></tr></thead>
        <tbody>
          <tr><td>FIFO</td><td>k</td></tr>
          <tr><td>LRU (最久未用)</td><td>k</td></tr>
          <tr><td>LFU</td><td>无限（最差）</td></tr>
          <tr><td>Marking (随机)</td><td><M>{"O(\\log k)"}</M></td></tr>
          <tr><td>离线最优 Belady</td><td>1（踢出&ldquo;最久后才访问&rdquo;的页）</td></tr>
        </tbody>
      </table>
      <Callout kind="proof" title="LRU 的 k-竞争证明">
        把请求分&ldquo;阶段&rdquo;：每阶段恰 k 个不同页。LRU 每阶段至多 k 次 miss；OPT 至少 1 次 miss（阶段间有新页）。故 CR ≤ k。
      </Callout>

      <h2>5. 经典问题 3：列表更新 (List Update)</h2>
      <p>
        访问一个链表项要走到它的位置。访问后可&ldquo;免费&rdquo;把它移到表头。<strong>Move-to-Front</strong> 策略是 2-竞争。
        这启发了<em>自适应哈夫曼</em>、<em>数据流压缩</em>。
      </p>

      <h2>6. 经典问题 4：k-Server</h2>
      <p>
        k 个服务器在度量空间，每来一个请求在某点 r_i，需要移动一个服务器到 r_i，移动成本 = 距离。
        Work Function Algorithm 是 (2k - 1)-竞争；k-Server 猜想（是否存在 k-竞争确定算法）未解。
      </p>

      <h2>7. 随机化在线算法</h2>
      <Callout kind="idea">
        随机 break-even 在滑雪租赁降 CR 到 e/(e-1)。原则上随机化让&ldquo;对手&rdquo;无法针对，破掉确定性下界。
      </Callout>

      <h2>8. 实例代码：LRU 缓存</h2>
      <DualCode
        python={`from collections import OrderedDict
class LRU:
    def __init__(self, cap): self.cap = cap; self.d = OrderedDict()
    def get(self, k):
        if k not in self.d: return -1
        self.d.move_to_end(k); return self.d[k]
    def put(self, k, v):
        if k in self.d: self.d.move_to_end(k)
        self.d[k] = v
        if len(self.d) > self.cap: self.d.popitem(last=False)
`}
        cpp={`// std::list + std::unordered_map<int, list::iterator>
`}
      />

      <h2>9. 应用</h2>
      <ul>
        <li>OS 页面置换、CPU 缓存；</li>
        <li>CDN / 云数据存储分层；</li>
        <li>任务流式调度；</li>
        <li>广告点击付费（AdWords 问题 1 − 1/e 近似）。</li>
      </ul>

      <Callout kind="note">
        推荐阅读：Borodin &amp; El-Yaniv 的 <em>Online Computation and Competitive Analysis</em>；
        MIT 6.046 Online Algorithms lecture。
      </Callout>
    </ChapterLayout>
  );
}
