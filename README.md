# Sellrithm

> 电商卖家的 AI 工具栈 · The AI Stack for Ecommerce Sellers

一个独立的、多语言（英 / 中 / 德 / 葡 / 日）AI 电商工具目录站。深色科技风设计，Astro + Tailwind CSS 静态站，专为 Cloudflare Pages 部署优化。

---

## 技术栈

- **Astro 5** — 静态站点生成，零 JS 默认输出，SEO 友好
- **Tailwind CSS 4** — 实用类样式系统
- **Content Collections** — 类型安全的 Markdown 内容管理
- **i18n 内置路由** — 自动多语言 URL 生成
- **@astrojs/sitemap** — 自动生成多语言 sitemap

---

## 本地开发

需要 Node.js 20+ 和 npm。

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 4321）
npm run dev

# 构建生产版本
npm run build

# 本地预览构建结果
npm run preview
```

构建产物在 `dist/` 目录，可以直接部署到任何静态托管服务。

---

## 部署到 Cloudflare Pages

### 推荐方式：通过 GitHub 自动部署

1. **把代码推到 GitHub 仓库**

   ```bash
   cd sellrithm
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/sellrithm.git
   git push -u origin main
   ```
https://github.com/bybitfutures-ui/sellrithm.git

2. **在 Cloudflare Pages 创建项目**

   - 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - 进入 **Workers & Pages → Create application → Pages → Connect to Git**
   - 选择刚刚推送的 `sellrithm` 仓库

3. **构建配置**

   | 字段 | 值 |
   |------|------|
   | Framework preset | `Astro` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | `/`（留空即可） |

4. **环境变量（在 Settings → Environment variables 添加）**

   ```
   NODE_VERSION = 20
   ```

5. **点击 Save and Deploy**

   首次构建约 1-2 分钟，每次 `git push` 后会自动重新部署。

### 备用方式：直接上传 dist 文件夹

如果暂时不想用 Git，可以本地构建后直接拖拽上传：

1. 本地运行 `npm install && npm run build`
2. 在 Cloudflare Pages 选择 **Direct Upload**
3. 把整个 `dist/` 文件夹拖进去

### 绑定自定义域名（sellrithm.com）

构建完成后：

1. 在 Cloudflare Pages 项目里进入 **Custom domains → Set up a custom domain**
2. 输入 `sellrithm.com`
3. Cloudflare 会自动配置 DNS（如果域名已在 Cloudflare 托管）；如果不在，按提示加 CNAME 记录
4. SSL 证书自动签发，等几分钟生效

也建议同时把 `www.sellrithm.com` 重定向到根域名。

---

## 项目结构

```
sellrithm/
├── public/                     # 静态资源（favicon、robots.txt）
├── src/
│   ├── components/             # 可复用组件
│   │   ├── Header.astro        # 顶部导航 + 语言切换
│   │   ├── Footer.astro        # 页脚
│   │   ├── Hero.astro          # 首页 Hero 区（含 DataConsole）
│   │   ├── DataConsole.astro   # 终端风格数据控制台（首页右侧装饰）
│   │   ├── HomePage.astro      # 首页主体
│   │   ├── ToolCard.astro      # 工具卡片
│   │   ├── ToolsListing.astro  # 工具列表页
│   │   ├── ToolDetail.astro    # 工具详情页
│   │   ├── CategoryGrid.astro  # 分类网格
│   │   ├── CategoriesPage.astro
│   │   ├── AboutPage.astro
│   │   └── LanguageSwitcher.astro
│   ├── content/
│   │   ├── config.ts           # Zod schema（工具内容字段约束）
│   │   └── tools/              # 工具 Markdown 文件
│   │       ├── helium-10.md
│   │       ├── jungle-scout.md
│   │       └── ...（共 9 个）
│   ├── i18n/
│   │   ├── ui.ts               # 所有 UI 文案的四语翻译
│   │   └── utils.ts            # 语言工具函数 + 分类元数据
│   ├── layouts/
│   │   └── Layout.astro        # 基础 HTML 模板 + SEO meta + hreflang
│   ├── pages/
│   │   ├── index.astro         # 英文首页
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   ├── tools/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro    # 动态工具详情
│   │   ├── categories/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── [lang]/             # 非英语版本（zh/es/de）通过 getStaticPaths 生成
│   │       ├── index.astro
│   │       ├── about.astro
│   │       ├── tools/
│   │       └── categories/
│   └── styles/
│       └── global.css          # 主题变量 + 全局样式
├── astro.config.mjs            # Astro 配置（i18n、sitemap、tailwind）
├── package.json
└── tsconfig.json
```

---

## 多语言架构

- **默认语言**：英语，URL 无前缀（`/`、`/tools/`、`/about`）
- **其他语言**：URL 加前缀（`/zh/`、`/de/`、`/pt/`、`/ja/`）
- **UI 文案**：在 `src/i18n/ui.ts` 集中管理，5 种语言完全翻译

**语言选择说明**:
- 英语 (en)：头号市场，佣金最高，但竞争最激烈，长尾词慢慢做
- 中文 (zh)：你的母语优势，但流量主要来自小红书/知乎/微信群，不靠 Google SEO
- 德语 (de)：DACH 地区购买力最高，Amazon DE 全球第二大，SaaS 联盟空间未饱和。建议找德语撰稿人保证质量
- 葡语 (pt-BR)：巴西电商市场最大，葡语联盟竞争极少，对 AI 翻译宽容度高
- 日语 (ja)：Amazon JP 全球第三大，日本人付 SaaS 大方，但**日语母语者必须 review 全部内容**，AI 翻译会被识别
- **分类名称与描述**：在 `src/i18n/utils.ts` 的 `categories` 数组中维护，每个分类含 4 语言版本
- **工具内容（评测正文）**：当前为英文。这是有意为之的 MVP 决策——非英语用户能浏览站点、找到分类和工具，但深度评测内容暂时是英文。等流量起来再投入翻译。

`hreflang` 标签已配置好，搜索引擎能正确识别多语言版本。

---

## 如何添加新工具

1. 在 `src/content/tools/` 新建一个 markdown 文件，比如 `attentive.md`
2. 按现有工具的 frontmatter 格式填写元数据
3. Markdown body 写评测正文
4. **重要**：把 `affiliateUrl` 改成你真实的联盟链接（带你的 ref 参数）

frontmatter 字段示例（参考 `helium-10.md`）：

```yaml
---
name: "工具名"
tagline: "一句话描述"
categories: ["product-research", "advertising"]  # 必须是已定义的分类 slug
platforms: ["Amazon", "Shopify"]
pricing:
  model: "freemium"          # free | freemium | paid | enterprise
  from: "$29/mo"
  note: "可选的附加说明"
affiliateUrl: "https://example.com/?ref=sellrithm"  # 必须是有效 URL
homepageUrl: "https://example.com"
score: 8.5                   # 0-10
featured: true               # 是否首页推荐
bestFor: "最适合的用户类型描述"
pros:
  - "优点 1"
  - "优点 2"
cons:
  - "缺点 1"
alternatives: ["helium-10"]  # 关联工具 slug
publishedAt: 2026-05-25
logo: "AT"                   # 2-3 字母缩写
color: "#7C3AED"             # 品牌主色（用于工具卡片）
---

## 概览正文从这里开始
...
```

Zod schema 在 `src/content/config.ts`，构建时会校验所有字段。

---

## 如何添加新分类

编辑 `src/i18n/utils.ts` 的 `categories` 数组，按现有格式添加一项（包含 slug 和 4 语言的 name + description）。然后工具就可以引用这个新 slug 了，分类页面自动生成。

---

## 如何添加新语言

1. 在 `src/i18n/ui.ts` 的 `ui` 对象添加新语言键，复制英文版结构并翻译所有字段
2. 在 `src/i18n/utils.ts` 的每个分类对象的 `name` 和 `description` 加上新语言键
3. 在 `astro.config.mjs` 的 `locales` 数组添加新语言代码
4. 在所有 `src/pages/[lang]/*.astro` 的 `getStaticPaths` 里加上新语言

---

## 联盟链接配置

当前所有工具的 `affiliateUrl` 字段使用 `?ref=sellrithm` 占位符。**上线前必须**替换成你在每个程序里的真实联盟 ID：

| 工具 | 联盟程序 |
|------|---------|
| Helium 10 | helium10.com/affiliate-program |
| Jungle Scout | junglescout.com/affiliates |
| Klaviyo | klaviyo.com/partners |
| Triple Whale | impact.com（通过 Impact 网络） |
| Pebblely | pebblely.com（直接联系） |
| Photoroom | 通过 Impact 或直接 |
| Gorgias | gorgias.com/partners |
| CopyMonkey | 直接联系 |
| Vidyo.ai | 通过 Rewardful 或直接 |

申请联盟账号通常 1-2 周内审批通过（直接联系类的可能更快）。

---

## 设计系统

- **基调**：深色科技风，避开通用 AI 设计的紫色渐变陷阱
- **配色**：暖黑底色 `#0A0908` + 酸性柠檬绿 accent `#C8FF00`
- **字体**：Geist（无衬线主字体）+ JetBrains Mono（数据 / 标签 / 价格）
- **质感**：网格背景 + 噪点叠加 + 扫描线动画 + 神经网络装饰 + 终端式数据控制台
- 所有设计 token 在 `src/styles/global.css` 的 `@theme` 块统一管理

---

## License

私有项目，所有权归 sellrithm.com 所有。
# sellrithm
# sellrithm
