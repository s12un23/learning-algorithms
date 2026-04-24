/**
 * Next.js 配置 · 支持 GitHub Pages 静态部署
 *
 * 本地开发（npm run dev）：basePath 为空
 * GitHub Actions 部署时：CI 注入 BASE_PATH=/<repo-name>
 */
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
