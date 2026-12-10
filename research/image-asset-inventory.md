# 图片与视觉资产清单（Image Asset Inventory）

> 资产规范：全站采用“轻盈暖纸 + 晴海青 `#0f766e` + 晴空蓝 `#0284c7` + 暖琥珀 `#c67d1b` + 深海墨 `#102430`”统一色系。优先采用原创矢量 SVG 与本地化 WebP 品牌 Logo，禁止使用无关民航/跑道图，禁止外链不稳定第三方图片。

---

## 一、品牌 Logo 与站点图标资产

| 资产路径 | 用途 | 格式 | 尺寸规范 | 状态 |
|---|---|---|---|---|
| `public/brand/logo.svg` | 站点浅色背景主 Logo（2027 + 网络节点 + 专线弧线 + 2027机场推荐） | SVG | 矢量自适应 | 待创建（Phase 01） |
| `public/brand/logo-dark.svg` | 站点深色背景反白 Logo（页脚/深色卡片） | SVG | 矢量自适应 | 待创建（Phase 01） |
| `public/brand/logo.png` | 站点 PNG Logo（OG/结构化数据 Organization logo） | PNG | 512×512 / 透明底 | 待生成（Phase 01） |
| `public/favicon.svg` | 现代浏览器 SVG Favicon | SVG | 64×64 | 待创建（Phase 01） |
| `public/favicon.ico` | 兼容型 Favicon | ICO/PNG | 32×32 | 待生成（Phase 01） |

---

## 二、12 家机场品牌本地化 Logo 清单

全部从已核验返回 HTTP 200 的参考源下载至 `src/assets/brands/<slug>/logo.webp` 与 `public/images/brands/<slug>.webp`，统一透明背景与 `BrandLogo.astro` 组件渲染（含规范 `alt` 与品牌校验）：

| 编号 | 品牌 | 目标目录 | 来源核验 |
|---|---|---|---|
| 01 | 边缘节点 EdgeNova | `src/assets/brands/edgenova/logo.webp` | HTTP 200 (`image/webp`) |
| 02 | 极连云 JiLianYun | `src/assets/brands/jilianyun/logo.webp` | HTTP 200 (`image/webp`) |
| 03 | 光年梯 Lightyear | `src/assets/brands/lightyear/logo.webp` | HTTP 200 (`image/webp`) |
| 04 | 速界 SpeedWorld | `src/assets/brands/speedworld/logo.webp` | HTTP 200 (`image/webp`) |
| 05 | 快狸 KuaiLi | `src/assets/brands/kuaili/logo.webp` | HTTP 200 (`image/webp`) |
| 06 | 可信云 Kosing Cloud | `src/assets/brands/kosing/logo.webp` | HTTP 200 (`image/webp`) |
| 07 | 云界线 YunJieXian | `src/assets/brands/yunjiexian/logo.webp` | HTTP 200 (`image/webp`) |
| 08 | 大佬云 DaLaoYun | `src/assets/brands/dalaoyun/logo.webp` | HTTP 200 (`image/webp`) |
| 09 | 环球梯 HuanQiuTi | `src/assets/brands/huanqiuti/logo.webp` | HTTP 200 (`image/webp`) |
| 10 | 闪电鼠 ShanDianShu | `src/assets/brands/shandianshu/logo.webp` | HTTP 200 (`image/webp`) |
| 11 | 榴莲云 LiuLianYun | `src/assets/brands/liulianyun/logo.webp` | HTTP 200 (`image/webp`) |
| 12 | 神行加速 ShenXing | `src/assets/brands/shenxing/logo.webp` | HTTP 200 (`image/webp`) |

---

## 三、原创专题插画与配图系统（10 套统一视觉资产）

| 编号 | 资产路径 | 主题说明 | 应用位置 |
|---|---|---|---|
| 01 | `public/images/illustrations/hero-network.svg` | 首页 Hero 全球网络节点与跨境专线拓扑插画（带柔和动态呼吸节点） | 首页第 1 屏 Hero |
| 02 | `public/images/illustrations/node-topology.svg` | 网络节点拓扑结构插画（国内入口 → 跨境传输 → 亚太/欧美落地） | 节点地区页 `/nodes/`、首页 |
| 03 | `public/images/illustrations/global-routes.svg` | 全球线路连接插画（港/日/新/美/台/韩/欧多区域互联） | `/ranking/`、`/recommend/`、推荐类文章 |
| 04 | `public/images/illustrations/topic-ranking-cover.svg` | 机场推荐专题封面（编辑榜单 + 节点网络视觉） | 推荐类文章封面与专题页 |
| 05 | `public/images/illustrations/line-iplc.svg` | IPLC 物理专线示意图（Layer-1 点对点直连示意） | 首页第 7 屏、`/node-lines/`、`/iplc-airports/` |
| 06 | `public/images/illustrations/line-iepl.svg` | IEPL 以太网专线示意图（Layer-2 企业以太专线示意） | 首页第 7 屏、`/node-lines/`、`/iepl-airports/` |
| 07 | `public/images/illustrations/line-bgp.svg` | BGP 多线智能路由与 CN2 GIA 示意图（Layer-3 自治系统路由） | 首页第 7 屏、`/node-lines/`、`/bgp-airports/` |
| 08 | `public/images/illustrations/brand-profile-cover.svg` | 品牌档案与评测封面背景视觉 | 12 家品牌详情页与品牌评测文章 |
| 09 | `public/images/illustrations/category-plans-cover.svg` | 套餐成本与流量倍率分析封面 | `/plans/`、套餐价格类文章 |
| 10 | `public/images/illustrations/client-tutorial-cover.svg` | 多端客户端订阅配置插画（Clash / Shadowrocket / Mihomo / sing-box） | `/clients/`、`/tutorials/`、客户端教程文章 |
| 11 | `public/images/patterns/grid-nodes.svg` | 全站极淡背景纹理（轻盈纸感经纬节点纹） | 全局 `body` 背景层 |
