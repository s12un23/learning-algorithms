# 部署指南

本项目已配好 Next.js 静态导出 + GitHub Actions，一次推送自动发布。

## 一、首次部署（约 5 分钟）

### 1. 本地初始化 Git

```bash
cd website
git init
git add .
git commit -m "init: algorithm learning platform"
git branch -M main
```

### 2. 在 GitHub 上创建空仓库

打开 [github.com/new](https://github.com/new)：

- **Repository name**：任取（如 `algo-learn`、`learning-algorithms`）
- **Public**（GitHub Pages 免费版只支持公开仓库；私有需 Pro 账号）
- ⚠️ **下面三个选项都不要勾**：
  - ❌ Add a README file
  - ❌ Add .gitignore
  - ❌ Choose a license

  原因：本地已有提交，GitHub 端再初始化文件会导致首推冲突。

点击 **Create repository**。

### 3. 关联并推送

复制新仓库页面给出的 remote URL，然后：

```bash
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main
```

> 首次 push 若要求输入凭据：Username 为 GitHub 用户名；Password 需 **Personal Access Token**（不是账户密码）。
> 生成路径：[github.com/settings/tokens](https://github.com/settings/tokens) → Generate new token (classic) → 勾 `repo` 权限 → 复制。

### 4. 启用 GitHub Pages

进仓库 → `Settings` → 左侧 `Pages` → **Build and deployment** → **Source** 下拉选 **GitHub Actions**。

### 5. 等待首次构建

进 `Actions` 标签，能看到 `Deploy to GitHub Pages` 正在跑，约 2 分钟后发布到：

```
https://<用户名>.github.io/<仓库名>/
```

---

## 二、日常更新

改完内容后：

```bash
git add .
git commit -m "update: xxx"
git push
```

Actions 自动重部署。

---

## 三、自定义域名（可选）

1. 在 `public/` 放 `CNAME` 文件，内容为域名，如 `algo.example.com`；
2. 在域名 DNS 处添加 CNAME 记录，指向 `<用户名>.github.io`；
3. Settings → Pages → Custom domain 填入域名；
4. 如果启用自定义域名，workflow 中的 `BASE_PATH` 不再需要 —— 可改为空字符串（见下文）。

---

## 四、常见问题排查

### Q1：Actions 报 `SyntaxError ... espree.cjs ... Unexpected token`

这是 `actions/configure-pages` 尝试静态解析 `next.config.mjs` 时失败。本仓库已规避 —— workflow 不再传 `static_site_generator: next`，而是直接用仓库名派生 `BASE_PATH`。

### Q2：页面 404 / 样式丢失

基本是 `BASE_PATH` 不对。用自定义域名的请把 workflow 里的 `BASE_PATH` 改为：

```yaml
env:
  BASE_PATH: ""
```

用 GitHub 默认域名的保持 `/${{ github.event.repository.name }}` 即可。

### Q3：部署后链接跳转到 localhost / 路径错误

检查代码里有没有硬编码的 `http://` 链接或 `<a href="/xxx">`（应当用 `<Link href="/xxx">`，Next 会自动补 basePath）。

### Q4：构建失败于依赖安装阶段

Actions 用 `npm ci`，要求提交 `package-lock.json`。首次推送请确认已 `git add package-lock.json`。

---

## 五、本地验证

推送前建议先本地跑通：

```bash
# 模拟 GitHub Pages 的带 basePath 构建
BASE_PATH=/learning-algorithms npm run build

# 预览
npx serve out -p 3001
# 访问 http://localhost:3001/learning-algorithms/
```

---

## 六、技术原理

- `next.config.mjs` 中 `output: "export"` 让 Next.js 导出为纯静态 HTML/JS/CSS；
- CI 注入 `BASE_PATH=/<repo-name>`，Next 会把所有 `<Link>` 与资源前缀自动加上；
- `public/.nojekyll` 阻止 GitHub Pages 用 Jekyll 处理 `_next/*` 等下划线目录；
- 所有可视化组件带 `"use client"`，即使静态导出后仍能交互（React 客户端渲染）。
