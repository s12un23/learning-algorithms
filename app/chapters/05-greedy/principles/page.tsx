import { ChapterLayout } from "@/components/ChapterLayout";
import { Callout } from "@/components/Callout";
import { M, MB } from "@/components/Math";
import { findChapter } from "@/lib/chapters";

export default function Page() {
  const chapter = findChapter("05-greedy")!;
  return (
    <ChapterLayout chapter={chapter} current="principles">
      <h1>贪心要素与证明模板</h1>

      <p>
        本页把&ldquo;贪心算法怎么设计、怎么证明&rdquo;讲到&ldquo;可操作&rdquo;的颗粒度。
        把这几个模板背下来，你写贪心算法时就有可复用的&ldquo;证明脚手架&rdquo;。
      </p>

      <h2>1. 贪心算法的两个要素</h2>
      <Callout kind="insight">
        <ul className="list-disc pl-5">
          <li><strong>最优子结构</strong>：问题的最优解&ldquo;包含&rdquo;其子问题的最优解。证法：剪切粘贴（与 DP 一样）。</li>
          <li><strong>贪心选择性</strong>：存在一个<em>局部最优</em>的选择，使得全局最优解包含它（或可改写成包含它）。证法：交换论证或 stays-ahead。</li>
        </ul>
      </Callout>

      <h2>2. 设计贪心算法的 5 步</h2>
      <ol>
        <li><strong>形式化</strong>：写出形式化的问题（输入 / 输出 / 可行性 / 目标）；</li>
        <li><strong>候选策略</strong>：列出几种&ldquo;当前最优&rdquo;的候选（按什么排序？按什么优先级？）；</li>
        <li><strong>手算小例子</strong>：对小输入每种候选策略都跑一遍，剔除明显反例；</li>
        <li><strong>构造 &amp; 证明</strong>：对留下的策略用交换论证或 stays-ahead 证明；</li>
        <li><strong>实现 &amp; 复杂度</strong>：通常排序 + 一次扫描，<M>{"O(n\\log n)"}</M>。</li>
      </ol>

      <h2>3. 证明模板 A：交换论证</h2>
      <Callout kind="proof">
        目标：证&ldquo;存在最优解满足贪心做的第一个选择&rdquo;。
        <ol className="list-decimal pl-5">
          <li>取<strong>任意</strong>最优解 <M>S^*</M>；</li>
          <li>若 <M>S^*</M> 的第一个（或&ldquo;与贪心选择对应的位置&rdquo;）不是贪心选的 <M>g</M>，找到 <M>S^*</M> 中相应元素 <M>s</M>；</li>
          <li>证明把 <M>s</M> 换成 <M>g</M> 后得到的 <M>{"\\hat S"}</M>：
            <ul>
              <li>仍然可行（满足约束）；</li>
              <li>不差（目标函数值不降 / 不升）。</li>
            </ul>
          </li>
          <li>对 <M>{"\\hat S"}</M> 去掉贪心已做的第一步，对剩下子问题归纳。</li>
        </ol>
      </Callout>

      <h3>交换论证示例：活动选择</h3>
      <p>
        若最优解的第一个活动不是结束时间最早的那个 <M>a_1</M>，把它换成 <M>a_1</M>，
        由 <M>{"f_1 \\le f_k"}</M>，后面活动仍兼容 —— 替换不会变差。
      </p>

      <h3>交换论证示例：任务调度最小化总完成时间</h3>
      <p>
        一台机器跑 n 个任务，用时 <M>t_i</M>，最小化 <M>{"\\sum C_i"}</M>。贪心：按 <M>t_i</M> 升序。证明：若最优调度里存在相邻对 <M>(i, j)</M> 满足 <M>{"t_i > t_j"}</M>，
        交换后 <M>{"\\sum C"}</M> 减小 <M>{"t_i - t_j > 0"}</M>。故存在最优解按升序。
      </p>

      <h2>4. 证明模板 B：Stays Ahead</h2>
      <Callout kind="proof">
        适用于&ldquo;选最多&rdquo;或&ldquo;覆盖最多&rdquo;类问题。
        记贪心算法的第 <M>k</M> 个选择为 <M>g_k</M>，任意最优解的第 <M>k</M> 个为 <M>{"o_k"}</M>。
        用归纳法证明 <M>{"r(g_k) \\le r(o_k)"}</M>（r 是&ldquo;消耗资源量&rdquo;）。既然贪心用得总是不多于最优，最终能选到至少一样多。
      </Callout>

      <h2>5. 证明模板 C：拟阵 (Matroid) 判据</h2>
      <p>
        一个三元组 <M>{"(E, \\mathcal I)"}</M>：E 是元素集合，<M>{"\\mathcal I \\subseteq 2^E"}</M> 是&ldquo;独立集&rdquo;集合，满足：
      </p>
      <ol>
        <li><strong>包含封闭</strong>：<M>{"A \\in \\mathcal I, B \\subseteq A \\Rightarrow B \\in \\mathcal I"}</M>；</li>
        <li><strong>交换性</strong>：若 <M>{"A, B \\in \\mathcal I, |A| < |B|"}</M>，则存在 <M>{"x \\in B \\setminus A"}</M> 使 <M>{"A \\cup \\{x\\} \\in \\mathcal I"}</M>。</li>
      </ol>
      <Callout kind="insight" title="拟阵定理">
        在拟阵中求&ldquo;最大权独立集&rdquo;：贪心（按权降序加元素，若仍独立则加入）必然最优。
        <p className="mt-1">
          经典拟阵：
          <ul className="list-disc pl-5">
            <li><strong>图拟阵</strong>：图的无环边集；MST = 最小权<em>基</em>；</li>
            <li><strong>分区拟阵</strong>：按容量限制选元素，应用于带截止时间任务调度；</li>
            <li><strong>匹配拟阵</strong>（变体）：二部图匹配。</li>
          </ul>
        </p>
      </Callout>

      <h2>6. 贪心 vs DP 之间的&ldquo;灰色地带&rdquo;</h2>
      <ul>
        <li><strong>分数背包</strong>：贪心可；<strong>0/1 背包</strong>：DP；</li>
        <li><strong>单机调度最小化总完成时间</strong>：贪心；<strong>带截止时间多机</strong>：NP-hard；</li>
        <li><strong>区间选择 (活动选择)</strong>：贪心；<strong>区间加权覆盖</strong>：DP 或 LP 松弛；</li>
        <li><strong>最小生成树</strong>：贪心；<strong>Steiner 树</strong>：NP-hard。</li>
      </ul>

      <h2>7. 常用排序键</h2>
      <table>
        <thead><tr><th>问题</th><th>排序键</th></tr></thead>
        <tbody>
          <tr><td>活动选择</td><td>结束时间升序</td></tr>
          <tr><td>总完成时间最小</td><td>处理时间升序</td></tr>
          <tr><td>带权总完成时间最小</td><td><M>{"t_i / w_i"}</M> 升序</td></tr>
          <tr><td>分数背包</td><td>单位价值 <M>{"v_i / w_i"}</M> 降序</td></tr>
          <tr><td>Huffman</td><td>频率升序，弹两个最小合并</td></tr>
          <tr><td>Kruskal MST</td><td>边权升序</td></tr>
          <tr><td>任务截止 + 罚款</td><td>罚款降序，按截止时间填</td></tr>
        </tbody>
      </table>

      <Callout kind="warn" title="千万别这么做">
        &ldquo;题目说要最优，我凭感觉排个序试试提交&rdquo; —— 不证明就交，大多要挂。
        贪心的正确性<strong>永远需要严格证明</strong>。
      </Callout>
    </ChapterLayout>
  );
}
