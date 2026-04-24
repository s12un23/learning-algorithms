import Link from "next/link";
import { chapters } from "@/lib/chapters";

export default function Home() {
  const core = chapters.filter((c) => c.flavor === "core");
  const rest = chapters.filter((c) => c.flavor !== "core");

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-ink-200 bg-gradient-to-br from-white via-brand-50 to-white p-8 md:p-10 shadow-card">
        <div className="text-xs font-semibold tracking-wider text-brand-600 uppercase">
          Algorithm Design & Analysis
        </div>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold text-ink-900 tracking-tight">
          从第一性原理重构你的算法直觉
        </h1>
        <p className="mt-3 text-ink-600 leading-7 max-w-3xl">
          本平台系统讲解算法设计与分析的 12 章核心内容，融合{" "}
          <span className="font-medium text-ink-800">
            MIT 6.046 / Stanford CS161 / Berkeley CS170 · CS188 / Princeton COS 226 / CLRS
          </span>{" "}
          的讲授思路重建。特别针对
          <strong>分治、动态规划、贪心</strong>三章做最充分、详尽的阐释 ——
          含交互式可视化、严格的正确性证明、LeetCode 练习题映射。
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          <Link href="/chapters/03-divide-conquer" className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 font-medium">
            开始：分治章节 →
          </Link>
          <Link href="/chapters/04-dynamic-programming" className="px-4 py-2 rounded-lg bg-white border border-ink-200 text-ink-700 hover:border-brand-400 font-medium">
            动态规划
          </Link>
          <Link href="/chapters/05-greedy" className="px-4 py-2 rounded-lg bg-white border border-ink-200 text-ink-700 hover:border-brand-400 font-medium">
            贪心
          </Link>
          <Link href="/proof-toolkit" className="px-4 py-2 rounded-lg bg-white border border-ink-200 text-ink-700 hover:border-brand-400 font-medium">
            证明工具箱
          </Link>
        </div>
      </section>

      <section>
        <header className="flex items-end justify-between mb-4">
          <div>
            <div className="text-xs font-semibold tracking-wider text-warm-600 uppercase">
              核心三章 · 考察重点
            </div>
            <h2 className="text-xl font-bold text-ink-900">分治 · 动态规划 · 贪心</h2>
          </div>
          <span className="text-sm text-ink-500">含交互可视化 & 证明</span>
        </header>
        <div className="grid gap-4 md:grid-cols-3">
          {core.map((c) => (
            <Link
              key={c.slug}
              href={`/chapters/${c.slug}`}
              className="group rounded-xl border border-ink-200 bg-white p-5 shadow-card hover:shadow-hover hover:border-brand-300 transition"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-warm-600">Ch {c.num}</span>
                <span className="inline-block px-2 py-0.5 text-[10px] rounded bg-warm-100 text-warm-600 font-semibold">
                  CORE
                </span>
              </div>
              <h3 className="mt-1 text-lg font-bold text-ink-900 group-hover:text-brand-700">
                {c.title}
              </h3>
              <p className="text-sm text-ink-500 mt-1">{c.subtitle}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-1.5 py-0.5 rounded bg-ink-50 text-ink-600 border border-ink-100"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {c.topics && (
                <div className="mt-3 text-xs text-ink-500">
                  含 <span className="font-semibold text-ink-800">{c.topics.length}</span> 个子主题
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <header className="flex items-end justify-between mb-4">
          <div>
            <div className="text-xs font-semibold tracking-wider text-ink-500 uppercase">
              全部章节
            </div>
            <h2 className="text-xl font-bold text-ink-900">12 章学习路径</h2>
          </div>
        </header>
        <div className="grid gap-3 md:grid-cols-3">
          {rest.map((c) => (
            <Link
              key={c.slug}
              href={`/chapters/${c.slug}`}
              className="rounded-lg border border-ink-200 bg-white p-4 hover:border-brand-300 hover:shadow-card transition"
            >
              <div className="text-xs font-mono text-ink-400">Ch {c.num}</div>
              <div className="mt-0.5 font-semibold text-ink-900">{c.title}</div>
              <div className="text-xs text-ink-500 mt-0.5">{c.subtitle}</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {c.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-1.5 py-0.5 rounded bg-ink-50 text-ink-500 border border-ink-100"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-ink-900">本平台怎么学？</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3 text-sm leading-7 text-ink-700">
          <div>
            <div className="font-semibold text-brand-700">① 先看「第一性原理」</div>
            每章开篇追问：我们为什么需要这个技巧？它在问题结构中抓住了什么本质？再引入算法。
          </div>
          <div>
            <div className="font-semibold text-brand-700">② 再用「可视化」验证直觉</div>
            交互式 step-through 可视化让算法每一步的状态具体可见，防止"会背代码但不懂运行过程"。
          </div>
          <div>
            <div className="font-semibold text-brand-700">③ 最后做「证明 + 题目」</div>
            用交换论证、数学归纳、势能等工具把直觉转为严谨证明；配经典题目与变式做知识迁移。
          </div>
        </div>
      </section>
    </div>
  );
}
