# 算法设计与分析 · 学习平台

> 一个交互式的算法学习网站，从第一性原理重构经典算法的&ldquo;直觉 → 证明 → 代码&rdquo;链路。

覆盖 12 章核心内容，特别强化**分治 / 动态规划 / 贪心**三大板块；融合 MIT 6.046、Stanford CS161、Berkeley CS170 & CS188、Princeton COS 226 与 CLRS 的讲授思路。

## ✨ 特色

- **30+ 算法专题页**，每页含&ldquo;第一性原理 → 递推/证明 → 代码 → 复杂度 → 变体 → LeetCode 练习&rdquo;闭环
- **8 个交互式可视化**：归并排序、快速排序、最近点对、LCS 填表与回溯、0/1 背包、Huffman 树构造、Dijkstra 松弛、Kruskal 边选择
- **Python + C++ 双语言代码**（一键切换、一键复制）
- **KaTeX 数学公式**原生渲染
- **严格证明**：循环不变量、交换论证、数学归纳、势能法、决策树下界……
- **LeetCode 题库联动**：66+ 精选题，按算法分组，一键跳转 leetcode.cn / leetcode.com
- **浅色主题**，完全响应式

## 📚 章节一览

| # | 章节 | 亮点 |
|---|---|---|
| 01 | 引言 | RAM 模型、循环不变量、三种复杂度 |
| 02 | 数学基础 | 渐近记号、递归树、主定理 |
| **03** | **分治** | 归并 / 快排 / BFPRT / Strassen / FFT / 最近点对 / 凸包 |
| **04** | **动态规划** | 钢条 / 矩阵连乘 / LCS / 编辑距离 / 最优BST / Johnson / 背包 / LIS |
| **05** | **贪心** | 活动选择 / Huffman / 并查集 / MST (Kruskal & Prim) / Dijkstra |
| 06 | 摊还分析 | 聚合 / 记账 / 势能三法 |
| 07 | 随机算法 | Las Vegas / Monte Carlo / Rabin-Karp / Miller-Rabin |
| 08 | NP 完全 | Cook-Levin、归约链 |
| 09 | 近似算法 | 顶点覆盖 / 集合覆盖 / TSP / FPTAS |
| 10 | 网络流 | Ford-Fulkerson、Max-Flow Min-Cut |
| 11 | 在线算法 | 竞争比、Ski Rental、Paging |
| 12 | 搜索 | 回溯、分支限界、A*、元启发式 |

## 🚀 本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
# 访问 http://localhost:3000

# 3. 静态构建
npm run build      # 产物在 out/
npx serve out      # 本地预览静态站点
```

## 🌐 部署

一键部署到 **GitHub Pages**：把代码推上 `main` 分支，Actions 会自动构建并发布。详细步骤见 [`DEPLOY.md`](./DEPLOY.md)。

也可部署到 Vercel / Netlify / Cloudflare Pages —— 都支持 Next.js 静态导出，开箱即用。

## 🧩 目录结构

```
app/                         Next.js App Router
  chapters/                  12 章主题页（每章 1 总览 + N 子主题）
    03-divide-conquer/
    04-dynamic-programming/
    05-greedy/
    ...
  leetcode/                  LeetCode 练习题索引
  proof-toolkit/             证明工具箱（归纳、交换、势能……）

components/
  viz/                       交互可视化（MergeSort / QuickSort /
                             ClosestPair / LCS / Knapsack / Huffman /
                             Dijkstra / Kruskal）
  ChapterLayout.tsx          章节布局含左侧子主题导航
  Code.tsx                   Python/C++ 切换代码块
  Math.tsx                   KaTeX 封装
  Callout.tsx                各类提示块（洞察 / 证明 / 警告……）
  StepPlayer.tsx             通用 step-through 动画控制器
  LCBox.tsx                  章内嵌入的 LeetCode 练习卡

lib/
  chapters.ts                章节与子主题元数据
  leetcode.ts                LeetCode 题库数据
```

## 🛠 技术栈

- [Next.js 14](https://nextjs.org/) · App Router · 静态导出
- [Tailwind CSS](https://tailwindcss.com/)
- [KaTeX](https://katex.org/) + `react-katex`
- TypeScript

## 🧭 学习建议

1. **先刷第一性原理**：每章 `principles` 页先把&ldquo;为什么这么设计&rdquo;看懂；
2. **再看交互可视化**：亲手单步跑一次，对齐你的脑内模型；
3. **然后读证明**：交换论证、归纳、主定理——不会证明 ≠ 真的懂；
4. **最后刷 LeetCode**：每页底部的题目就是&ldquo;直觉迁移&rdquo;练习；
5. **配合阅读**：每章尾部给出对应的 MIT / Stanford / Berkeley 课程章节，深挖必读。

## 📖 参考资料

- Cormen, Leiserson, Rivest & Stein, *Introduction to Algorithms* (CLRS), 4th ed.
- Dasgupta, Papadimitriou, Vazirani, *Algorithms* (Berkeley CS170 教材, [免费 PDF](https://people.eecs.berkeley.edu/~vazirani/algorithms.html))
- Kleinberg & Tardos, *Algorithm Design*
- Russell & Norvig, *Artificial Intelligence: A Modern Approach* (AIMA)
- MIT OCW 6.046J *Design and Analysis of Algorithms*
- Stanford CS161 *Design and Analysis of Algorithms*
- Berkeley CS188 *Introduction to Artificial Intelligence*
- Princeton COS 226 *Algorithms*

## 📄 License

MIT — 欢迎 fork、改造、用于个人/非商业学习。
