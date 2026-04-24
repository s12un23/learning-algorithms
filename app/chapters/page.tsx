import Link from "next/link";
import { chapters } from "@/lib/chapters";

export default function AllChapters() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-ink-900 mb-4">全部章节</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {chapters.map((c) => (
          <Link
            key={c.slug}
            href={`/chapters/${c.slug}`}
            className="rounded-xl border border-ink-200 bg-white p-5 hover:shadow-card hover:border-brand-300 transition"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-ink-400">Ch {c.num}</span>
              {c.flavor === "core" && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-warm-100 text-warm-600 font-semibold">
                  CORE
                </span>
              )}
            </div>
            <div className="mt-1 font-semibold text-ink-900">{c.title}</div>
            <div className="text-sm text-ink-500 mt-0.5">{c.subtitle}</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {c.tags.map((t) => (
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
    </div>
  );
}
