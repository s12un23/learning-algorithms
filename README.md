# 算法设计与分析 · 学习平台

一个用来系统化学习算法设计与分析的交互式网站。融合 MIT 6.046 / Stanford CS161 / Berkeley CS170 & CS188 / CLRS 的讲解思路，特别强化<strong>分治 / 动态规划 / 贪心</strong>三大核心章节。

## 特性

- 12 章全覆盖，30+ 算法专题页
- **交互式可视化**：归并、快排、最近点对、LCS、0/1 背包、Huffman、Dijkstra、Kruskal
- Python + C++ 双语言代码切换 + 一键复制
- KaTeX 数学公式渲染
- 严格的正确性证明（循环不变量、交换论证、归纳、势能法……）
- **LeetCode 题库映射**：每个算法都配对相关 LC 题目，一键跳转 leetcode.cn / leetcode.com
- 浅色主题，响应式

## 本地开发

```bash
npm install
npm run dev           # http://localhost:3000
npm run build         # 静态导出到 out/
```

## 部署到 GitHub Pages

见 [`DEPLOY.md`](./DEPLOY.md) —— `git push` 即自动发布。

## 目录结构

```
app/                      Next.js App Router 页面
  chapters/               12 章主题页
    03-divide-conquer/    分治（核心）
    04-dynamic-programming/ DP（核心）
    05-greedy/            贪心（核心）
    …
  leetcode/               LeetCode 练习题索引
  proof-toolkit/          证明工具箱
components/               复用组件
  viz/                    交互可视化（归并 / 快排 / 最近点对 / LCS / 背包 / Huffman / Dijkstra / Kruskal）
  …
lib/
  chapters.ts             章节导航元数据
  leetcode.ts             LC 题库数据
```

## 技术栈

- [Next.js 14](https://nextjs.org/) (App Router, static export)
- [Tailwind CSS](https://tailwindcss.com/)
- [KaTeX](https://katex.org/) + react-katex（数学公式）
- TypeScript
