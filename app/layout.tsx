import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { chapters } from "@/lib/chapters";

export const metadata: Metadata = {
  title: "算法设计与分析 · 学习平台",
  description: "算法设计与分析的第一性原理讲解 + 交互可视化；融合 MIT 6.046 / Stanford CS161 / Berkeley CS170 / CS188 / CLRS。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen">
        <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/85 backdrop-blur">
          <div className="mx-auto max-w-7xl px-5 py-3 flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 font-semibold text-ink-800">
              <span className="inline-block w-6 h-6 rounded bg-gradient-to-br from-brand-500 to-brand-700"></span>
              <span>算法设计与分析</span>
            </Link>
            <nav className="hidden md:flex gap-4 text-sm text-ink-600">
              <Link className="hover:text-brand-600" href="/chapters/03-divide-conquer">分治</Link>
              <Link className="hover:text-brand-600" href="/chapters/04-dynamic-programming">动态规划</Link>
              <Link className="hover:text-brand-600" href="/chapters/05-greedy">贪心</Link>
              <Link className="hover:text-brand-600" href="/chapters">全部章节</Link>
              <Link className="hover:text-brand-600" href="/proof-toolkit">证明工具箱</Link>
            </nav>
            <Link href="/leetcode" className="ml-auto text-sm text-ink-600 hover:text-brand-600">LeetCode 题库</Link>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-5 py-8">{children}</main>
        <footer className="mt-16 border-t border-ink-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-6 text-sm text-ink-500 flex flex-wrap items-center justify-between gap-3">
            <span>© Algorithm Design & Analysis Learning Platform</span>
            <span>参考：CLRS · MIT 6.046 · Stanford CS161 · Berkeley CS170/CS188 · Princeton COS 226</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
