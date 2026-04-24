# 部署到 GitHub Pages

本项目已配置好 Next.js 静态导出 + GitHub Actions，一次推送自动发布。

## 一、首次部署（5 分钟）

### 1. 把 `website/` 推成一个独立 Git 仓库

```bash
cd D:\Algorithms\website
git init
git add .
git commit -m "init: algorithm learning platform"
```

> 注意：不要把 `D:\Algorithms\` 整体推上去 —— 里面的 `ppt/` 和 `extracted/` 是你的课程原件，不应泄露。

### 2. 在 GitHub 上创建新仓库

例如仓库名 `algo-learn`（随意），**可见性选 Public**（GitHub Pages 免费版只支持公开仓库）。

### 3. 关联并推送

```bash
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

### 4. 在 GitHub 网页启用 Pages

- 进入仓库 → `Settings` → `Pages`
- `Build and deployment` → `Source` 选 **GitHub Actions**

### 5. 第一次构建会自动触发

进入 `Actions` 页面能看到 `Deploy to GitHub Pages` 工作流正在跑，约 2 分钟后会发布到：

```
https://<你的用户名>.github.io/<仓库名>/
```

---

## 二、日常更新

改了内容后：

```bash
git add .
git commit -m "update: xxx"
git push
```

Actions 会自动重跑部署。

---

## 三、自定义域名（可选）

如果你有自己的域名（如 `algo.yourname.com`）：

1. 在 `website/public/` 放一个 `CNAME` 文件，里面写域名；
2. 在域名 DNS 处添加 CNAME 记录指向 `<用户名>.github.io`；
3. GitHub Settings → Pages → 填写 Custom domain。

---

## 四、本地构建验证

部署前可本地验证构建：

```bash
npm install
npm run build      # 生成 out/ 目录
# 起一个本地静态服务器查看：
npx serve out
```

如果本地构建失败，CI 也会失败 —— 先 `npm run build` 本地通过再推。

---

## 五、技术说明

- `next.config.mjs` 中 `output: "export"` 把 Next.js 项目导出为纯静态 HTML/JS/CSS；
- `BASE_PATH` 环境变量由 GitHub Actions 自动注入 `/<仓库名>`，保证资源路径正确；
- `public/.nojekyll` 阻止 GitHub Pages 把以 `_` 开头的文件（Next.js 的 `_next/*`）误作 Jekyll 模板；
- 所有交互可视化均为客户端组件 (`"use client"`)，静态导出后仍可交互。
