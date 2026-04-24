export interface SubTopic {
  slug: string;
  title: string;
  brief: string;
}

export interface Chapter {
  slug: string;
  num: string;
  title: string;
  subtitle: string;
  flavor: "core" | "standard";
  tags: string[];
  topics?: SubTopic[];
}

export const chapters: Chapter[] = [
  {
    slug: "01-introduction",
    num: "01",
    title: "引言",
    subtitle: "算法、正确性、效率与下界思想",
    flavor: "standard",
    tags: ["RAM 模型", "问题与算法", "计算复杂性"],
  },
  {
    slug: "02-math",
    num: "02",
    title: "数学基础",
    subtitle: "渐近记号、递归方程、主定理",
    flavor: "standard",
    tags: ["O/Θ/Ω", "代换法", "递归树", "主定理"],
  },
  {
    slug: "03-divide-conquer",
    num: "03",
    title: "分治",
    subtitle: "把大问题切成平衡的小问题 —— 三章核心 I",
    flavor: "core",
    tags: ["归并/快排", "Karatsuba", "Strassen", "FFT", "最近点对", "凸包"],
    topics: [
      { slug: "principles", title: "分治原理与递归方程", brief: "Divide-Conquer-Combine 三步法及 T(n)=aT(n/b)+f(n) 的求解" },
      { slug: "merge-sort", title: "归并排序", brief: "最基础的 O(n log n) 排序，可视化递归树与合并过程" },
      { slug: "quick-sort", title: "快速排序", brief: "Partition 方案、随机化与最坏 / 平均复杂度分析" },
      { slug: "heap-sort", title: "堆排序", brief: "建堆与下沉调整的 O(n) / O(n log n) 分析" },
      { slug: "binary-search", title: "折半搜索", brief: "决策树模型与比较下界" },
      { slug: "big-integer", title: "大整数乘法", brief: "Karatsuba：从 4 次到 3 次子乘法" },
      { slug: "matrix-mult", title: "矩阵乘法 (Strassen)", brief: "8→7 次子乘法，复杂度 O(n^{log₂ 7})" },
      { slug: "kth-element", title: "第 k 小元素 (BFPRT)", brief: "中位数的中位数，线性时间选择" },
      { slug: "closest-pair", title: "最近点对", brief: "鸽巢原理证明条带内只需比较 6 个点" },
      { slug: "fft", title: "快速傅立叶变换", brief: "单位根、蝴蝶运算、多项式乘法 O(n log n)" },
      { slug: "convex-hull", title: "凸包", brief: "Graham 扫描 (摊还分析) 与分治法" },
      { slug: "problems", title: "经典题目与变式", brief: "双数组中位数、最大子数组、循环移位、逆序对…" },
    ],
  },
  {
    slug: "04-dynamic-programming",
    num: "04",
    title: "动态规划",
    subtitle: "最优子结构 + 重叠子问题 —— 三章核心 II",
    flavor: "core",
    tags: ["状态设计", "转移方程", "矩阵连乘", "LCS", "背包"],
    topics: [
      { slug: "principles", title: "DP 原理与设计范式", brief: "最优子结构、重叠子问题、记忆化与自底向上" },
      { slug: "rod-cutting", title: "钢条切割", brief: "入门例题：一维 DP 的本源" },
      { slug: "matrix-chain", title: "矩阵连乘", brief: "区间 DP 的模板：O(n³) 分段断点" },
      { slug: "lcs", title: "最长公共子序列", brief: "二维 DP，附回溯方案与 Hirschberg 优化" },
      { slug: "edit-distance", title: "编辑距离", brief: "LCS 的兄弟问题，Levenshtein 与滚动数组" },
      { slug: "optimal-bst", title: "最优二叉搜索树", brief: "带概率的搜索期望最小化" },
      { slug: "flowshop", title: "流水作业调度", brief: "Johnson 不等式：DP 发现 → 贪心的过程" },
      { slug: "knapsack", title: "0/1 背包", brief: "二维 → 一维滚动，及其与完全背包的对比" },
      { slug: "lis", title: "最长递增子序列", brief: "O(n²) DP 与 O(n log n) patience sorting" },
      { slug: "interval-dp", title: "区间 / 树形 / 状压 DP", brief: "常见进阶 DP 模型概览" },
      { slug: "patterns", title: "DP 思维模板", brief: "状态定义五问 + 正确性证明四步" },
    ],
  },
  {
    slug: "05-greedy",
    num: "05",
    title: "贪心",
    subtitle: "每一步做当前最优选择 —— 三章核心 III",
    flavor: "core",
    tags: ["交换论证", "活动选择", "Huffman", "MST", "Dijkstra"],
    topics: [
      { slug: "principles", title: "贪心要素与证明模板", brief: "贪心选择性、最优子结构、交换论证范式" },
      { slug: "activity-selection", title: "活动选择", brief: "按结束时间排序的贪心策略" },
      { slug: "huffman", title: "哈夫曼编码", brief: "前缀码、最优二叉树与无损压缩" },
      { slug: "union-find", title: "并查集", brief: "按秩合并 + 路径压缩，反阿克曼复杂度" },
      { slug: "kruskal", title: "Kruskal 最小生成树", brief: "排边 + 并查集的经典组合" },
      { slug: "prim", title: "Prim 最小生成树", brief: "与 Dijkstra 同构的思想" },
      { slug: "dijkstra", title: "Dijkstra 最短路", brief: "非负权图的单源最短路径" },
      { slug: "exchange", title: "交换论证与反例陷阱", brief: "何时贪心失效？（0/1 背包、硬币找零反例）" },
    ],
  },
  {
    slug: "06-amortized",
    num: "06",
    title: "摊还分析",
    subtitle: "聚合、核算、势能：把最坏分摊开",
    flavor: "standard",
    tags: ["聚合分析", "记账法", "势能法"],
  },
  {
    slug: "07-randomized",
    num: "07",
    title: "随机算法",
    subtitle: "Las Vegas / Monte Carlo 与随机化的威力",
    flavor: "standard",
    tags: ["随机快排", "Hash", "Rabin-Karp", "素性测试"],
  },
  {
    slug: "08-np-complete",
    num: "08",
    title: "NP 完全",
    subtitle: "可判定、多项式归约与 Cook-Levin",
    flavor: "standard",
    tags: ["P/NP", "归约", "Cook-Levin", "SAT/TSP/3-染色"],
  },
  {
    slug: "09-approximation",
    num: "09",
    title: "近似算法",
    subtitle: "不求最优，但求可证的近似比",
    flavor: "standard",
    tags: ["ρ-近似", "顶点覆盖", "TSP", "集合覆盖"],
  },
  {
    slug: "10-network-flow",
    num: "10",
    title: "网络流",
    subtitle: "增广路与最大流最小割定理",
    flavor: "standard",
    tags: ["Ford-Fulkerson", "Edmonds-Karp", "二分匹配"],
  },
  {
    slug: "11-online",
    num: "11",
    title: "在线算法",
    subtitle: "竞争比与对抗性分析",
    flavor: "standard",
    tags: ["LRU", "Ski-rental", "Paging"],
  },
  {
    slug: "12-search",
    num: "12",
    title: "搜索",
    subtitle: "回溯、分支限界与启发式",
    flavor: "standard",
    tags: ["回溯法", "分支限界", "A*"],
  },
];

export function findChapter(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}
