import Link from "next/link";
import { leetcodeCatalog, cnUrl, enUrl } from "@/lib/leetcode";
import { chapters } from "@/lib/chapters";

const diffColor: Record<string, string> = {
  Easy: "bg-mint-100 text-emerald-700 border-mint-200",
  Medium: "bg-warm-100 text-warm-600 border-warm-200",
  Hard: "bg-red-100 text-red-700 border-red-200",
};

export default function Page() {
  // 按章节分组
  const byChapter: Record<string, typeof leetcodeCatalog> = {};
  for (const g of leetcodeCatalog) {
    byChapter[g.chapter] ??= [];
    byChapter[g.chapter].push(g);
  }

  const total = leetcodeCatalog.reduce((acc, g) => acc + g.problems.length, 0);

  return (
    <div>
      <section className="rounded-2xl border border-ink-200 bg-gradient-to-br from-white via-brand-50 to-white p-7 shadow-card">
        <div className="text-xs font-semibold tracking-wider text-brand-600 uppercase">LeetCode 练习题库</div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-ink-900">{total} 道题 · 按章节映射</h1>
        <p className="mt-2 text-ink-600 leading-7 max-w-3xl">
          每一组算法后面我们都挑选了最能代表&ldquo;此算法直觉&rdquo;的 LeetCode
          题目。做题时把本平台的&ldquo;第一性原理&rdquo;推导对照上去，算法就真正&ldquo;内化&rdquo;了。
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-0.5 rounded bg-mint-100 text-emerald-700 border border-mint-200">Easy</span>
          <span className="px-2 py-0.5 rounded bg-warm-100 text-warm-600 border border-warm-200">Medium</span>
          <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 border border-red-200">Hard</span>
          <span className="px-2 py-0.5 rounded bg-ink-50 text-ink-500 border border-ink-200">
            点击打开 leetcode.cn 中文版；&ldquo;EN&rdquo; 打开 leetcode.com
          </span>
        </div>
      </section>

      <div className="mt-8 space-y-10">
        {chapters
          .filter((c) => byChapter[c.slug])
          .map((c) => (
            <section key={c.slug}>
              <header className="flex items-end justify-between mb-3">
                <div>
                  <div className="text-xs font-mono text-ink-400">Ch {c.num}</div>
                  <h2 className="text-xl font-bold text-ink-900">
                    <Link href={`/chapters/${c.slug}`} className="hover:text-brand-700">
                      {c.title}
                    </Link>
                  </h2>
                </div>
                <Link
                  href={`/chapters/${c.slug}`}
                  className="text-xs text-ink-500 hover:text-brand-600"
                >
                  去章节 →
                </Link>
              </header>
              <div className="space-y-5">
                {byChapter[c.slug].map((group) => (
                  <div key={group.topic} className="rounded-xl border border-ink-200 bg-white shadow-card overflow-hidden">
                    <div className="px-5 py-3 border-b border-ink-100 bg-gradient-to-r from-brand-50 to-white">
                      <div className="text-xs text-ink-500">{group.tagline}</div>
                      <h3 className="font-semibold text-ink-900 mt-0.5">
                        {group.topicSlug ? (
                          <Link
                            href={`/chapters/${group.chapter}/${group.topicSlug}`}
                            className="hover:text-brand-700"
                          >
                            {group.topic}
                          </Link>
                        ) : group.topic}
                      </h3>
                    </div>
                    <div className="divide-y divide-ink-100">
                      {group.problems.map((p) => (
                        <div key={p.id} className="flex items-center gap-3 px-5 py-2 hover:bg-ink-50 transition">
                          <span className="font-mono text-xs text-ink-400 w-10">#{p.id}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${diffColor[p.difficulty]}`}>
                            {p.difficulty}
                          </span>
                          <div className="flex-1 min-w-0">
                            <a
                              href={cnUrl(p.slug)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-medium text-ink-800 hover:text-brand-700"
                            >
                              {p.titleZh}
                            </a>
                            <span className="text-xs text-ink-400 ml-2">{p.title}</span>
                            {p.note && (
                              <span className="text-xs text-ink-500 ml-2">· {p.note}</span>
                            )}
                          </div>
                          <a
                            href={enUrl(p.slug)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] px-1.5 py-0.5 rounded bg-ink-50 text-ink-500 border border-ink-200 hover:border-brand-300"
                          >
                            EN
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}
