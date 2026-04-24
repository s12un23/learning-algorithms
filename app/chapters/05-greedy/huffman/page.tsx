import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { DualCode } from "@/components/Code";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";
import HuffmanViz from "@/components/viz/HuffmanViz";
import { LCBox } from "@/components/LCBox";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="huffman">
      <h1>哈夫曼编码 (Huffman Coding)</h1>

      <p>
        1952 年 David Huffman 在 MIT 信息论课的期末作业中发明。它是历史上第一个&ldquo;最优前缀码&rdquo;构造算法，
        应用遍及 gzip、JPEG、MP3 等所有无损压缩场景。
      </p>

      <h2>1. 问题：最优前缀码</h2>
      <p>
        每个字符 <M>x</M> 出现概率 <M>{"f_x"}</M>，用二进制串 <M>c(x)</M> 编码。要求：
      </p>
      <ul>
        <li><strong>前缀性</strong>：任一编码不是另一编码的前缀（可即时解码）；</li>
        <li><strong>最小期望长度</strong>：<M>{"B(T) = \\sum_x f_x |c(x)|"}</M>。</li>
      </ul>
      <Callout kind="insight">
        前缀码可用二叉树表示：左=0、右=1，字符在叶子上。则 <M>{"|c(x)|"}</M> = x 在树中的深度。
        问题等价于：<strong>构造一棵带权叶子的二叉树，使 <M>{"\\sum f_x\\cdot\\text{depth}(x)"}</M> 最小。</strong>
      </Callout>

      <h2>2. 贪心算法</h2>
      <ol>
        <li>建一个森林，每个字符一棵单点树；</li>
        <li>重复 n - 1 次：在森林中<strong>取出权值最小的两棵树</strong>，合并成一棵（根权 = 子权之和）；</li>
        <li>最终剩下的树即 Huffman 树。</li>
      </ol>

      <h2>3. 交互可视化</h2>
      <HuffmanViz />

      <h2>4. 正确性（两步证明）</h2>

      <h3>4.1 贪心选择性：最小两频字符处于最深层</h3>
      <Callout kind="proof">
        设最优树 <M>T</M>，最深层两叶子为 <M>{"a, b"}</M>，频率最小的两字符为 <M>{"x, y"}</M>（<M>{"f_x \\le f_y"}</M>）。
        把 <M>a</M> 与 <M>x</M> 交换，<M>b</M> 与 <M>y</M> 交换，得 <M>{"T'"}</M>：
        <MB>{"B(T') - B(T) = (f_x - f_a)(d_a - d_x) + (f_y - f_b)(d_b - d_y) \\le 0"}</MB>
        （因 <M>{"f_x \\le f_a, d_a \\ge d_x"}</M>，两项都 ≤ 0）。所以 <M>T'</M> 不差，且 <M>x, y</M> 位于最深层。
      </Callout>

      <h3>4.2 最优子结构</h3>
      <Callout kind="proof">
        合并 <M>{"x, y \\to z"}</M>（<M>{"f_z = f_x + f_y"}</M>），字符集变 <M>{"C' = C - \\{x, y\\} \\cup \\{z\\}"}</M>。
        设 <M>T'</M> 为 C' 的 Huffman 树，加回 x, y 作 z 的子叶得 T：
        <MB>{"B(T) = B(T') + f_x + f_y"}</MB>
        若 C 存在更优树 <M>T^*</M>（x, y 仍为兄弟），去掉得到 C' 的更优解，矛盾。
      </Callout>
      <p>由 4.1 和 4.2，归纳证明贪心每步得最优。</p>

      <h2>5. 代码</h2>
      <DualCode
        title="Huffman Coding"
        python={`import heapq
from dataclasses import dataclass, field
from typing import Optional

@dataclass(order=True)
class Node:
    freq: int
    sym: str = field(compare=False, default="")
    left: Optional["Node"] = field(compare=False, default=None)
    right: Optional["Node"] = field(compare=False, default=None)

def huffman(freqs: dict):
    pq = [Node(f, s) for s, f in freqs.items()]
    heapq.heapify(pq)
    while len(pq) > 1:
        a = heapq.heappop(pq); b = heapq.heappop(pq)
        heapq.heappush(pq, Node(a.freq + b.freq, "", a, b))
    root = pq[0]
    # 生成编码
    codes = {}
    def walk(node, path):
        if not node.left and not node.right:
            codes[node.sym] = path or "0"
            return
        if node.left:  walk(node.left,  path + "0")
        if node.right: walk(node.right, path + "1")
    walk(root, "")
    return root, codes

root, codes = huffman({'a': 12, 'b': 40, 'c': 15, 'd': 8, 'e': 25})
for k, v in sorted(codes.items()):
    print(f"{k}: {v}")
`}
        cpp={`struct Node {
    int freq; char sym;
    Node *l = nullptr, *r = nullptr;
    bool operator>(const Node& o) const { return freq > o.freq; }
};

Node* huffman(map<char,int>& freqs){
    priority_queue<Node*, vector<Node*>, function<bool(Node*,Node*)>>
        pq([](Node* a, Node* b){ return a->freq > b->freq; });
    for (auto& [s, f] : freqs) pq.push(new Node{f, s});
    while (pq.size() > 1) {
        Node* a = pq.top(); pq.pop();
        Node* b = pq.top(); pq.pop();
        pq.push(new Node{a->freq + b->freq, 0, a, b});
    }
    return pq.top();
}
`}
      />

      <h2>6. 复杂度</h2>
      <p>优先队列做法 <M>{"O(n \\log n)"}</M>；若概率已排序，双队列法可 <M>O(n)</M>。</p>

      <h2>7. 与熵的关系</h2>
      <Callout kind="insight" title="信息论下界">
        Shannon 熵 <M>{"H(p) = -\\sum p_i \\log_2 p_i"}</M>。任何前缀码的平均长度 <M>\ge H(p)</M>。
        Huffman 编码满足 <M>{"H(p) \\le \\bar\\ell \\le H(p) + 1"}</M>。
        说明 Huffman 已经离&ldquo;理论最优&rdquo;至多差 1 比特（每符号）。
      </Callout>

      <h2>8. 变体</h2>
      <ul>
        <li><strong>自适应 Huffman</strong>：边扫描边更新概率表；</li>
        <li><strong>算术编码</strong>：进一步逼近熵，可达 <M>{"\\bar\\ell \\to H(p)"}</M>；</li>
        <li><strong>范式 Huffman (Canonical)</strong>：只存编码长度表，节约传输开销，JPEG / Deflate 实现方式；</li>
        <li><strong>k 叉 Huffman</strong>：合并 k 棵树，处理磁带合并代价（下面这题）。</li>
      </ul>

      <h2>9. 扩展题：k 个有序文件合并代价最小</h2>
      <Callout kind="idea">
        <M>k</M> 个有序文件，长度 <M>{"\\ell_1, \\dots, \\ell_k"}</M>，每次合并两文件代价 = 两长度之和。总合并代价最小？
        — <strong>就是 Huffman 编码！</strong>把每文件长度当&ldquo;频率&rdquo;。很典的&ldquo;换皮题&rdquo;。
      </Callout>

      <LCBox chapter="05-greedy" topic="huffman" />
    </ChapterLayout>
  );
}
