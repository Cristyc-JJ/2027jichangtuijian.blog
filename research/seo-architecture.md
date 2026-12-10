# 全站 SEO 与信息架构设计规范（SEO Architecture）

> 正式域名：`https://2027jichangtuijian.blog`
> 技术框架：Astro（静态生成 SSG） + `@astrojs/sitemap` + `@astrojs/rss` + Pagefind 离线全文索引

---

## 一、URL 规范与站点目录树

- 全站强制使用**小写英文语义路径 + 尾部斜杠**（`trailingSlash: 'always'`），与 `canonical` 和 `sitemap.xml` 保持 100% 一致。
- 正式页面清单（共 37 个独立核心页面 + 30 篇深度文章页 = 67 个以上高质量可索引 HTML 页面）：
  - 首页：`/`
  - 排行与推荐专题（10 页）：`/ranking/`、`/recommend/`、`/stable-airports/`、`/cheap-airports/`、`/value-airports/`、`/monthly-airports/`、`/annual-airports/`、`/iplc-airports/`、`/iepl-airports/`、`/bgp-airports/`
  - 套餐与对比工具（2 页）：`/plans/`、`/comparison/`
  - 品牌库与 12 品牌详情（13 页）：`/brands/` 及 `/brands/{edgenova,jilianyun,lightyear,speedworld,kuaili,kosing,yunjiexian,dalaoyun,huanqiuti,shandianshu,liulianyun,shenxing}/`
  - 知识、节点、客户端与排查（7 页）：`/node-lines/`、`/nodes/`、`/clients/`、`/tutorials/`、`/knowledge/`、`/guides/`、`/troubleshooting/`
  - FAQ 与站点合规（6 页）：`/faq/`、`/about/`、`/contact/`、`/privacy/`、`/terms/`、`/disclaimer/`
  - 30 篇深度原创文章：`/articles/<slug>/`

---

## 二、On-Page SEO 硬性标准

1. **Answer First 内容结构**：每个专题页与文章页首段即直接回答目标搜索意图，再展开表格、原理解析与细节。
2. **唯一 Meta 体系**：
   - 每个页面拥有唯一 `<title>`（含核心关键词与 `| 2027机场推荐` 后缀，长度控制在 22–38 个中文字符等效宽度）。
   - 每个页面拥有唯一 `<meta name="description">`，自然涵盖主词与辅助词，提供明确点击价值。
   - 每个页面仅有一个主 `<h1>`，严禁多个页面共用相同 `H1` 或 `Title`。
   - 合理层级 `H2` / `H3`，文章页自动生成侧边/顶部锚点目录（TOC）。
3. **Canonical 与 Robots**：
   - 全站正式页面均输出规范 `<link rel="canonical" href="https://2027jichangtuijian.blog/..." />`。
   - 严禁对任何正式内容页面误设 `noindex`。
4. **内链网络（Hub & Spoke）**：
   - 首页 → 11 大专题榜 / 套餐中心 / 12 品牌详情 / 知识库 / 精选文章。
   - 每篇文章底部强制输出：相关文章（3–4 篇） + 关联机场品牌推荐内链（3 家） + 更新记录。
   - 面包屑导航（Breadcrumb）覆盖除首页外的全部内页。

---

## 三、JSON-LD 结构化数据矩阵

| 页面类型 | 注入的 JSON-LD Schema |
|---|---|
| 全站公共（Layout） | `Organization`（含 Brand Logo、域名、联系方式） + `WebSite`（含站内搜索 `SearchAction`） |
| 全部内页 | `BreadcrumbList`（与页面可见面包屑 100% 同步） |
| 首页与 11 大排行榜专题页 | `ItemList`（列出当页收录的机场品牌顺序与详情链接） |
| 30 篇深度文章页 & 12 篇品牌评测页 | `Article`（含 `headline`、`datePublished`、`dateModified`、`author`、`publisher`、`image`） |
| 客户端教程页（`/tutorials/` 及客户端文章） | `HowTo`（结构化导入步骤：`step` 数组） |
| FAQ 页面与含问答模块页面 | `FAQPage`（仅当页面存在真实可见的问答对时输出，确保与可见内容完全一致） |

---

## 四、技术 SEO 与诚实性红线

- **索引与订阅文件**：`/robots.txt`（允许主流爬虫并指向 Sitemap）、`/sitemap.xml`（经 `@astrojs/sitemap` 生成并做路由重写确保 `/sitemap.xml` 与 `/sitemap-index.xml` 均可直接访问，无 404）、`/rss.xml`（输出 30 篇最新深度文章）。
- **Pagefind 站内搜索**：构建后执行 `npx pagefind --site dist`，支持中文分词即时检索全部品牌、套餐、FAQ 与 30 篇深度文章。
- **反虚假信息红线**：不伪造测速截图或下载速率、不虚构实时在线节点数、不伪造用户评价或星级评分、不虚构品牌成立年限、不承诺任何机场“永久稳定”或“永不失联”。
