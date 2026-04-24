export interface LCProblem {
  id: number;
  title: string;
  titleZh: string;
  difficulty: "Easy" | "Medium" | "Hard";
  slug: string; // 用于 leetcode.cn / leetcode.com URL
  note?: string;
}

export interface LCGroup {
  topic: string;
  chapter: string; // 章节 slug
  topicSlug?: string; // 子主题 slug（可选）
  tagline: string;
  problems: LCProblem[];
}

export const leetcodeCatalog: LCGroup[] = [
  {
    topic: "分治 · 归并与逆序",
    chapter: "03-divide-conquer",
    topicSlug: "merge-sort",
    tagline: "「按中点切分 + 有序合并」的经典范式",
    problems: [
      { id: 912, title: "Sort an Array", titleZh: "排序数组", difficulty: "Medium", slug: "sort-an-array", note: "用归并 / 快排 AC" },
      { id: 148, title: "Sort List", titleZh: "排序链表", difficulty: "Medium", slug: "sort-list", note: "链表版归并排序" },
      { id: 493, title: "Reverse Pairs", titleZh: "翻转对", difficulty: "Hard", slug: "reverse-pairs", note: "归并时计数" },
      { id: 315, title: "Count of Smaller Numbers After Self", titleZh: "计算右侧小于当前元素的个数", difficulty: "Hard", slug: "count-of-smaller-numbers-after-self", note: "归并 / 树状数组" },
      { id: 327, title: "Count of Range Sum", titleZh: "区间和的个数", difficulty: "Hard", slug: "count-of-range-sum", note: "前缀和 + 归并" },
    ],
  },
  {
    topic: "分治 · 快排与选择",
    chapter: "03-divide-conquer",
    topicSlug: "quick-sort",
    tagline: "Partition 思想驱动的题目",
    problems: [
      { id: 75, title: "Sort Colors", titleZh: "颜色分类", difficulty: "Medium", slug: "sort-colors", note: "三路划分 (Dutch flag)" },
      { id: 215, title: "Kth Largest Element", titleZh: "数组中的第K个最大元素", difficulty: "Medium", slug: "kth-largest-element-in-an-array", note: "Quickselect / 堆" },
      { id: 973, title: "K Closest Points to Origin", titleZh: "最接近原点的 K 个点", difficulty: "Medium", slug: "k-closest-points-to-origin" },
      { id: 324, title: "Wiggle Sort II", titleZh: "摆动排序 II", difficulty: "Hard", slug: "wiggle-sort-ii", note: "Quickselect + 三路划分" },
    ],
  },
  {
    topic: "分治 · 二分搜索",
    chapter: "03-divide-conquer",
    topicSlug: "binary-search",
    tagline: "区间 / 答案空间的单调性",
    problems: [
      { id: 704, title: "Binary Search", titleZh: "二分查找", difficulty: "Easy", slug: "binary-search" },
      { id: 33, title: "Search in Rotated Sorted Array", titleZh: "搜索旋转排序数组", difficulty: "Medium", slug: "search-in-rotated-sorted-array" },
      { id: 153, title: "Find Minimum in Rotated Sorted Array", titleZh: "寻找旋转排序数组中的最小值", difficulty: "Medium", slug: "find-minimum-in-rotated-sorted-array" },
      { id: 4, title: "Median of Two Sorted Arrays", titleZh: "寻找两个正序数组的中位数", difficulty: "Hard", slug: "median-of-two-sorted-arrays", note: "O(log(m+n)) 分治" },
      { id: 410, title: "Split Array Largest Sum", titleZh: "分割数组的最大值", difficulty: "Hard", slug: "split-array-largest-sum", note: "答案空间二分" },
      { id: 875, title: "Koko Eating Bananas", titleZh: "爱吃香蕉的珂珂", difficulty: "Medium", slug: "koko-eating-bananas" },
      { id: 1011, title: "Capacity To Ship Packages", titleZh: "在 D 天内送达包裹的能力", difficulty: "Medium", slug: "capacity-to-ship-packages-within-d-days" },
    ],
  },
  {
    topic: "分治 · 子数组与几何",
    chapter: "03-divide-conquer",
    topicSlug: "problems",
    tagline: "最近点对、最大子数组、凸包等",
    problems: [
      { id: 53, title: "Maximum Subarray", titleZh: "最大子数组和", difficulty: "Medium", slug: "maximum-subarray", note: "分治 + Kadane" },
      { id: 973, title: "K Closest Points", titleZh: "K 个最接近原点的点", difficulty: "Medium", slug: "k-closest-points-to-origin" },
      { id: 587, title: "Erect the Fence", titleZh: "安装栅栏", difficulty: "Hard", slug: "erect-the-fence", note: "凸包 Andrew 单调链" },
      { id: 218, title: "The Skyline Problem", titleZh: "天际线问题", difficulty: "Hard", slug: "the-skyline-problem", note: "分治 + 双指针合并" },
    ],
  },
  {
    topic: "DP · 一维线性",
    chapter: "04-dynamic-programming",
    topicSlug: "rod-cutting",
    tagline: "以某位置结尾的状态",
    problems: [
      { id: 70, title: "Climbing Stairs", titleZh: "爬楼梯", difficulty: "Easy", slug: "climbing-stairs" },
      { id: 198, title: "House Robber", titleZh: "打家劫舍", difficulty: "Medium", slug: "house-robber" },
      { id: 213, title: "House Robber II", titleZh: "打家劫舍 II", difficulty: "Medium", slug: "house-robber-ii" },
      { id: 337, title: "House Robber III", titleZh: "打家劫舍 III", difficulty: "Medium", slug: "house-robber-iii", note: "树形 DP" },
      { id: 746, title: "Min Cost Climbing Stairs", titleZh: "使用最小花费爬楼梯", difficulty: "Easy", slug: "min-cost-climbing-stairs" },
      { id: 343, title: "Integer Break", titleZh: "整数拆分", difficulty: "Medium", slug: "integer-break", note: "钢条切割同构" },
      { id: 279, title: "Perfect Squares", titleZh: "完全平方数", difficulty: "Medium", slug: "perfect-squares" },
      { id: 53, title: "Maximum Subarray", titleZh: "最大子数组和", difficulty: "Medium", slug: "maximum-subarray", note: "Kadane 是 DP" },
      { id: 300, title: "Longest Increasing Subsequence", titleZh: "最长递增子序列", difficulty: "Medium", slug: "longest-increasing-subsequence", note: "O(n²) + O(n log n)" },
      { id: 673, title: "Number of LIS", titleZh: "最长递增子序列的个数", difficulty: "Medium", slug: "number-of-longest-increasing-subsequence" },
    ],
  },
  {
    topic: "DP · 二维（字符串/网格）",
    chapter: "04-dynamic-programming",
    topicSlug: "lcs",
    tagline: "两序列 / 两维网格状态",
    problems: [
      { id: 1143, title: "Longest Common Subsequence", titleZh: "最长公共子序列", difficulty: "Medium", slug: "longest-common-subsequence", note: "二维 DP 开胃菜" },
      { id: 72, title: "Edit Distance", titleZh: "编辑距离", difficulty: "Hard", slug: "edit-distance" },
      { id: 583, title: "Delete Operation for Two Strings", titleZh: "两个字符串的删除操作", difficulty: "Medium", slug: "delete-operation-for-two-strings" },
      { id: 97, title: "Interleaving String", titleZh: "交错字符串", difficulty: "Medium", slug: "interleaving-string" },
      { id: 115, title: "Distinct Subsequences", titleZh: "不同的子序列", difficulty: "Hard", slug: "distinct-subsequences" },
      { id: 62, title: "Unique Paths", titleZh: "不同路径", difficulty: "Medium", slug: "unique-paths" },
      { id: 64, title: "Minimum Path Sum", titleZh: "最小路径和", difficulty: "Medium", slug: "minimum-path-sum" },
      { id: 174, title: "Dungeon Game", titleZh: "地下城游戏", difficulty: "Hard", slug: "dungeon-game", note: "逆向 DP" },
      { id: 221, title: "Maximal Square", titleZh: "最大正方形", difficulty: "Medium", slug: "maximal-square" },
    ],
  },
  {
    topic: "DP · 区间",
    chapter: "04-dynamic-programming",
    topicSlug: "matrix-chain",
    tagline: "长度递增填表 + 枚举断点",
    problems: [
      { id: 5, title: "Longest Palindromic Substring", titleZh: "最长回文子串", difficulty: "Medium", slug: "longest-palindromic-substring" },
      { id: 516, title: "Longest Palindromic Subsequence", titleZh: "最长回文子序列", difficulty: "Medium", slug: "longest-palindromic-subsequence" },
      { id: 647, title: "Palindromic Substrings", titleZh: "回文子串", difficulty: "Medium", slug: "palindromic-substrings" },
      { id: 132, title: "Palindrome Partitioning II", titleZh: "分割回文串 II", difficulty: "Hard", slug: "palindrome-partitioning-ii" },
      { id: 312, title: "Burst Balloons", titleZh: "戳气球", difficulty: "Hard", slug: "burst-balloons", note: "区间 DP 之王" },
      { id: 1039, title: "Minimum Score Triangulation", titleZh: "多边形三角剖分的最低得分", difficulty: "Medium", slug: "minimum-score-triangulation-of-polygon" },
      { id: 1000, title: "Minimum Cost to Merge Stones", titleZh: "合并石头的最低成本", difficulty: "Hard", slug: "minimum-cost-to-merge-stones" },
    ],
  },
  {
    topic: "DP · 背包",
    chapter: "04-dynamic-programming",
    topicSlug: "knapsack",
    tagline: "选 / 不选 状态",
    problems: [
      { id: 416, title: "Partition Equal Subset Sum", titleZh: "分割等和子集", difficulty: "Medium", slug: "partition-equal-subset-sum", note: "0/1 背包" },
      { id: 494, title: "Target Sum", titleZh: "目标和", difficulty: "Medium", slug: "target-sum" },
      { id: 474, title: "Ones and Zeroes", titleZh: "一和零", difficulty: "Medium", slug: "ones-and-zeroes", note: "二维费用背包" },
      { id: 322, title: "Coin Change", titleZh: "零钱兑换", difficulty: "Medium", slug: "coin-change", note: "完全背包求最小" },
      { id: 518, title: "Coin Change II", titleZh: "零钱兑换 II", difficulty: "Medium", slug: "coin-change-ii", note: "完全背包求方案数" },
      { id: 377, title: "Combination Sum IV", titleZh: "组合总和 Ⅳ", difficulty: "Medium", slug: "combination-sum-iv" },
      { id: 279, title: "Perfect Squares", titleZh: "完全平方数", difficulty: "Medium", slug: "perfect-squares" },
    ],
  },
  {
    topic: "DP · 状态压缩",
    chapter: "04-dynamic-programming",
    topicSlug: "interval-dp",
    tagline: "n ≤ 20 时的好朋友",
    problems: [
      { id: 847, title: "Shortest Path Visiting All Nodes", titleZh: "访问所有节点的最短路径", difficulty: "Hard", slug: "shortest-path-visiting-all-nodes", note: "状压 TSP" },
      { id: 943, title: "Find the Shortest Superstring", titleZh: "最短超级串", difficulty: "Hard", slug: "find-the-shortest-superstring" },
      { id: 1349, title: "Max Students Taking Exam", titleZh: "参加考试的最大学生数", difficulty: "Hard", slug: "maximum-students-taking-exam", note: "二进制 DP" },
      { id: 1799, title: "Maximize Score After N Operations", titleZh: "N 次操作后的最大分数和", difficulty: "Hard", slug: "maximize-score-after-n-operations" },
    ],
  },
  {
    topic: "贪心 · 区间调度",
    chapter: "05-greedy",
    topicSlug: "activity-selection",
    tagline: "结束时间排序 / 右端点排序",
    problems: [
      { id: 435, title: "Non-overlapping Intervals", titleZh: "无重叠区间", difficulty: "Medium", slug: "non-overlapping-intervals", note: "= 活动选择" },
      { id: 452, title: "Minimum Arrows to Burst Balloons", titleZh: "用最少数量的箭引爆气球", difficulty: "Medium", slug: "minimum-number-of-arrows-to-burst-balloons" },
      { id: 253, title: "Meeting Rooms II", titleZh: "会议室 II", difficulty: "Medium", slug: "meeting-rooms-ii", note: "扫描线 / 优先队列" },
      { id: 56, title: "Merge Intervals", titleZh: "合并区间", difficulty: "Medium", slug: "merge-intervals" },
      { id: 57, title: "Insert Interval", titleZh: "插入区间", difficulty: "Medium", slug: "insert-interval" },
      { id: 1288, title: "Remove Covered Intervals", titleZh: "删除被覆盖区间", difficulty: "Medium", slug: "remove-covered-intervals" },
    ],
  },
  {
    topic: "贪心 · 跳跃 / 推进",
    chapter: "05-greedy",
    topicSlug: "principles",
    tagline: "Stays-ahead 证明的好例子",
    problems: [
      { id: 55, title: "Jump Game", titleZh: "跳跃游戏", difficulty: "Medium", slug: "jump-game" },
      { id: 45, title: "Jump Game II", titleZh: "跳跃游戏 II", difficulty: "Medium", slug: "jump-game-ii" },
      { id: 134, title: "Gas Station", titleZh: "加油站", difficulty: "Medium", slug: "gas-station", note: "经典贪心" },
      { id: 402, title: "Remove K Digits", titleZh: "移掉 K 位数字", difficulty: "Medium", slug: "remove-k-digits", note: "单调栈 + 贪心" },
      { id: 316, title: "Remove Duplicate Letters", titleZh: "去除重复字母", difficulty: "Medium", slug: "remove-duplicate-letters" },
    ],
  },
  {
    topic: "贪心 · 哈夫曼 / 优先队列",
    chapter: "05-greedy",
    topicSlug: "huffman",
    tagline: "每次弹两个最小合并",
    problems: [
      { id: 1167, title: "Minimum Cost to Connect Sticks", titleZh: "连接棒材的最低费用", difficulty: "Medium", slug: "minimum-cost-to-connect-sticks", note: "= Huffman" },
      { id: 23, title: "Merge k Sorted Lists", titleZh: "合并 K 个升序链表", difficulty: "Hard", slug: "merge-k-sorted-lists" },
      { id: 632, title: "Smallest Range Covering Elements from K Lists", titleZh: "最小区间", difficulty: "Hard", slug: "smallest-range-covering-elements-from-k-lists" },
    ],
  },
  {
    topic: "图论 · MST / 最短路",
    chapter: "05-greedy",
    topicSlug: "kruskal",
    tagline: "Kruskal / Prim / Dijkstra 的直接应用",
    problems: [
      { id: 1584, title: "Min Cost to Connect All Points", titleZh: "连接所有点的最小费用", difficulty: "Medium", slug: "min-cost-to-connect-all-points", note: "= MST 模板" },
      { id: 1135, title: "Connecting Cities With Minimum Cost", titleZh: "最低成本联通所有城市", difficulty: "Medium", slug: "connecting-cities-with-minimum-cost" },
      { id: 743, title: "Network Delay Time", titleZh: "网络延迟时间", difficulty: "Medium", slug: "network-delay-time", note: "Dijkstra 模板" },
      { id: 787, title: "Cheapest Flights Within K Stops", titleZh: "K 站中转内最便宜的航班", difficulty: "Medium", slug: "cheapest-flights-within-k-stops", note: "Bellman-Ford / 变形 Dijkstra" },
      { id: 1631, title: "Path With Minimum Effort", titleZh: "最小体力消耗路径", difficulty: "Medium", slug: "path-with-minimum-effort", note: "Dijkstra 在网格" },
      { id: 778, title: "Swim in Rising Water", titleZh: "水位上升的泳池中游泳", difficulty: "Hard", slug: "swim-in-rising-water" },
    ],
  },
  {
    topic: "并查集",
    chapter: "05-greedy",
    topicSlug: "union-find",
    tagline: "按秩合并 + 路径压缩",
    problems: [
      { id: 684, title: "Redundant Connection", titleZh: "冗余连接", difficulty: "Medium", slug: "redundant-connection" },
      { id: 547, title: "Number of Provinces", titleZh: "省份数量", difficulty: "Medium", slug: "number-of-provinces" },
      { id: 200, title: "Number of Islands", titleZh: "岛屿数量", difficulty: "Medium", slug: "number-of-islands", note: "DFS / BFS / DSU" },
      { id: 721, title: "Accounts Merge", titleZh: "账户合并", difficulty: "Medium", slug: "accounts-merge" },
      { id: 952, title: "Largest Component Size by Common Factor", titleZh: "按公因数计算最大组件大小", difficulty: "Hard", slug: "largest-component-size-by-common-factor" },
      { id: 399, title: "Evaluate Division", titleZh: "除法求值", difficulty: "Medium", slug: "evaluate-division", note: "带权并查集" },
    ],
  },
  {
    topic: "摊还 · 单调栈 / 队列",
    chapter: "06-amortized",
    tagline: "总代价 O(n) 的均摊",
    problems: [
      { id: 84, title: "Largest Rectangle in Histogram", titleZh: "柱状图中最大的矩形", difficulty: "Hard", slug: "largest-rectangle-in-histogram", note: "单调栈，每元素入出一次" },
      { id: 739, title: "Daily Temperatures", titleZh: "每日温度", difficulty: "Medium", slug: "daily-temperatures" },
      { id: 239, title: "Sliding Window Maximum", titleZh: "滑动窗口最大值", difficulty: "Hard", slug: "sliding-window-maximum", note: "单调队列" },
      { id: 901, title: "Online Stock Span", titleZh: "股票价格跨度", difficulty: "Medium", slug: "online-stock-span" },
    ],
  },
  {
    topic: "随机 · 采样 / 哈希",
    chapter: "07-randomized",
    tagline: "Reservoir、Rabin-Karp、概率验证",
    problems: [
      { id: 382, title: "Linked List Random Node", titleZh: "链表随机节点", difficulty: "Medium", slug: "linked-list-random-node", note: "蓄水池抽样" },
      { id: 398, title: "Random Pick Index", titleZh: "随机数索引", difficulty: "Medium", slug: "random-pick-index" },
      { id: 28, title: "Find the Index of the First Occurrence", titleZh: "找出字符串中第一个匹配项的下标", difficulty: "Easy", slug: "find-the-index-of-the-first-occurrence-in-a-string", note: "Rabin-Karp / KMP" },
      { id: 710, title: "Random Pick with Blacklist", titleZh: "黑名单中的随机数", difficulty: "Hard", slug: "random-pick-with-blacklist" },
    ],
  },
  {
    topic: "在线 · LRU / LFU",
    chapter: "11-online",
    tagline: "常考的竞争比场景",
    problems: [
      { id: 146, title: "LRU Cache", titleZh: "LRU 缓存", difficulty: "Medium", slug: "lru-cache" },
      { id: 460, title: "LFU Cache", titleZh: "LFU 缓存", difficulty: "Hard", slug: "lfu-cache" },
      { id: 155, title: "Min Stack", titleZh: "最小栈", difficulty: "Medium", slug: "min-stack", note: "摊还 O(1) push" },
    ],
  },
  {
    topic: "搜索 · 回溯 / A*",
    chapter: "12-search",
    tagline: "剪枝、记忆化、启发式",
    problems: [
      { id: 46, title: "Permutations", titleZh: "全排列", difficulty: "Medium", slug: "permutations" },
      { id: 39, title: "Combination Sum", titleZh: "组合总和", difficulty: "Medium", slug: "combination-sum" },
      { id: 51, title: "N-Queens", titleZh: "N 皇后", difficulty: "Hard", slug: "n-queens" },
      { id: 37, title: "Sudoku Solver", titleZh: "解数独", difficulty: "Hard", slug: "sudoku-solver" },
      { id: 127, title: "Word Ladder", titleZh: "单词接龙", difficulty: "Hard", slug: "word-ladder", note: "BFS" },
      { id: 773, title: "Sliding Puzzle", titleZh: "滑动谜题", difficulty: "Hard", slug: "sliding-puzzle", note: "A* / BFS" },
      { id: 126, title: "Word Ladder II", titleZh: "单词接龙 II", difficulty: "Hard", slug: "word-ladder-ii" },
    ],
  },
];

export function cnUrl(slug: string): string {
  return `https://leetcode.cn/problems/${slug}/`;
}
export function enUrl(slug: string): string {
  return `https://leetcode.com/problems/${slug}/`;
}
