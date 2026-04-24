import Link from "next/link";
import { Chapter, SubTopic } from "@/lib/chapters";

export function ChapterLayout({
  chapter,
  current,
  children,
}: {
  chapter: Chapter;
  current?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="md:sticky md:top-[68px] h-max">
        <div className="rounded-xl border border-ink-200 bg-white p-3 shadow-card">
          <Link
            href={`/chapters/${chapter.slug}`}
            className="block font-semibold text-ink-800 hover:text-brand-700 mb-2"
          >
            {chapter.num}. {chapter.title}
          </Link>
          <div className="text-xs text-ink-500 mb-3">{chapter.subtitle}</div>
          {chapter.topics && (
            <nav className="space-y-0.5 text-sm">
              {chapter.topics.map((t: SubTopic) => (
                <Link
                  key={t.slug}
                  href={`/chapters/${chapter.slug}/${t.slug}`}
                  className={`block px-2 py-1 rounded hover:bg-brand-50 hover:text-brand-700 ${
                    current === t.slug ? "bg-brand-100 text-brand-800 font-medium" : "text-ink-700"
                  }`}
                >
                  {t.title}
                </Link>
              ))}
            </nav>
          )}
        </div>
        <Link
          href="/"
          className="mt-3 block text-xs text-ink-500 hover:text-brand-600"
        >
          ← 回到首页
        </Link>
      </aside>
      <article className="prose-doc rounded-xl border border-ink-200 bg-white p-7 shadow-card max-w-none">
        {children}
      </article>
    </div>
  );
}
