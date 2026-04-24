import Link from "next/link";
import { leetcodeCatalog, cnUrl, enUrl } from "@/lib/leetcode";

const diffColor: Record<string, string> = {
  Easy: "bg-mint-100 text-emerald-700 border-mint-200",
  Medium: "bg-warm-100 text-warm-600 border-warm-200",
  Hard: "bg-red-100 text-red-700 border-red-200",
};

/** 在子主题页尾部显示该主题对应的 LeetCode 题目 */
export function LCBox({ chapter, topic }: { chapter: string; topic?: string }) {
  const groups = leetcodeCatalog.filter(
    (g) => g.chapter === chapter && (!topic || g.topicSlug === topic)
  );
  if (!groups.length) return null;

  return (
    <div className="not-prose my-6 rounded-xl border border-ink-200 bg-gradient-to-br from-white to-brand-50 shadow-card overflow-hidden">
      <div className="px-4 py-2 border-b border-ink-100 bg-white/60 flex items-center justify-between">
        <span className="text-sm font-semibold text-ink-800">🎯 LeetCode 练习</span>
        <Link href="/leetcode" className="text-xs text-brand-600 hover:underline">查看全部题库 →</Link>
      </div>
      <div className="p-3 space-y-3">
        {groups.map((g) => (
          <div key={g.topic}>
            <div className="text-xs text-ink-500 mb-1.5">{g.tagline}</div>
            <div className="grid gap-1.5">
              {g.problems.map((p) => (
                <div key={p.id} className="flex items-center gap-2 text-sm">
                  <span className="font-mono text-xs text-ink-400 w-10">#{p.id}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${diffColor[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                  <a href={cnUrl(p.slug)} target="_blank" rel="noopener noreferrer"
                    className="flex-1 font-medium text-ink-800 hover:text-brand-700 truncate">
                    {p.titleZh}
                  </a>
                  <a href={enUrl(p.slug)} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] px-1.5 py-0.5 rounded bg-white text-ink-500 border border-ink-200 hover:border-brand-300">
                    EN
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
