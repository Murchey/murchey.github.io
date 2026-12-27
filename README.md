# Murchey · 文章与项目

使用 Vue 3、TypeScript、Tailwind CSS v4 构建的个人站点，视觉采用 HeroUI 主题结构搭配 GitHub Primer 风格的中性冷灰配色。站点以文章阅读和项目展示为核心。

## 特点

- **文章阅读**：文章列表支持按标签筛选；文章页提供阅读进度条、目录（桌面端侧栏 / 移动端折叠）、较新与较早文章导航。
- **项目展示**：成品项目卡片、项目详情页（核心特性 + README 文档渲染）、更多 GitHub 开源仓库。
- **GitHub 风格配色**：亮色冷灰画布 + 白色卡片 + GitHub 蓝强调，暗色深灰蓝画布；4px 小圆角与细描边，支持深色 / 浅色切换。
- 响应式布局，适配桌面与移动端。
- 备案号在构建时从本地 `beian.json` 读取（不入库）。

## 快速开始

```bash
npm install
npm run dev      # 开发
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览构建产物
```

## 目录结构

```
├── public/                     # 静态资源
├── src/
│   ├── assets/main.css         # HeroUI 主题结构与 GitHub 风格配色 token、Tailwind 配置与正文排版
│   ├── components/
│   │   ├── Navbar.vue          # 顶部导航
│   │   ├── Footer.vue          # 页脚（含备案号）
│   │   ├── ProjectCard.vue     # 项目卡片
│   │   └── ProjectIcon.vue     # 项目图标映射
│   ├── data/
│   │   ├── *.md                # 文章（frontmatter + Markdown）
│   │   ├── projects.ts         # 项目数据
│   │   └── readmes/            # 各项目 README
│   ├── lib/
│   │   ├── markdown.ts         # 文章解析、目录生成
│   │   └── github.ts           # GitHub 仓库信息
│   ├── router/index.ts         # 路由（/、/articles、/projects、/about）
│   ├── views/
│   │   ├── Home.vue            # 首页：最新文章 + 精选项目
│   │   ├── Articles.vue        # 文章列表
│   │   ├── ArticleDetail.vue   # 文章阅读页
│   │   ├── Projects.vue        # 项目展示
│   │   ├── ProjectDetail.vue   # 项目详情（README）
│   │   └── About.vue           # 关于（精简）
│   ├── App.vue
│   └── main.ts
├── index.html
└── vite.config.ts
```

## 迁移说明

- 原 Inspira UI 组件（`src/components/inspira/`）与下载页已移除。
- 旧地址 `/downloads` 重定向到 `/projects`，`/app/:id` 重定向到 `/projects/:id`，`/contact` 重定向到 `/about`。
- 文章 Markdown（`src/data/*.md`）不纳入仓库，只保存在本机与服务器，构建前需确保文件到位。
- 备案号：在项目根目录放置 `beian.json`（已在 `.gitignore` 中忽略）：

```json
{ "icp": "ICP 备案号", "police": "公安备案号" }
```
