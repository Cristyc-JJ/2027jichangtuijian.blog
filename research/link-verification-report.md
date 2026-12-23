# 12 家机场品牌官方入口核验报告（Link Verification Report）

> 核验时间：2026-12-10
> 核验工具：`scripts/check-brand-urls.mjs`（真实 HTTP GET 请求 + 重定向与 `code` 参数完整性核查）

| 序号 | 品牌 | 原始入口 URL | HTTP 状态 | 是否跳转 | 目标页标题 | `code` 参数保留 | 处理结论 |
|---|---|---|---|---|---|---|---|
| 01 | 边缘节点 EdgeNova | `/go/edgenova/`（随机跳转：`https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9`、`https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9`、`https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9`） | 200 | 随机JS跳转 | edgenova 线路检测 | ✅ 完整保留 (`WWiIvxL9`) | 按用户指定更新为三地址随机跳转 |
| 02 | 极连云 JiLianYun | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | 200 | 否 | 线路检测 | ✅ 完整保留 (`Uc4Y2yl5`) | 正常上线 |
| 03 | 光年梯 Lightyear | `https://gnt001.gntvipaff.cc/#/?code==5bgItxnH` | 200 | 否 | 线路检测 | ✅ 按用户指定链接更新 | 正常上线 |
| 04 | 速界 SpeedWorld | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | 200 | 否 | 速界 线路检测 | ✅ 完整保留 (`HOJbbjuY`) | 正常上线 |
| 05 | 快狸 KuaiLi | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | 200 | 否 | 快狸 线路检测 | ✅ 完整保留 (`531W9eSU`) | 正常上线 |
| 06 | 可信云 Kosing Cloud | `https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx` | 200 | 否 | 可信云 线路检测 | ✅ 完整保留 (`R2ekQaIx`) | 正常上线 |
| 07 | **云界线 YunJieXian** | `https\:/youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | **格式异常（已暂停）** | — | — | ⚠️ 等待正确地址 | **已暂停全站 CTA，未擅自猜测修复** |
| 08 | 大佬云 DaLaoYun | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | 200 | 否 | 大佬云线路检测 | ✅ 完整保留 (`LqIwc3Nf`) | 正常上线 |
| 09 | 环球梯 HuanQiuTi | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | 200 | 否 | 环球梯线路线路检测 | ✅ 完整保留 (`1T3PsUTF`) | 正常上线 |
| 10 | 闪电鼠 ShanDianShu | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | 200 | 否 | 闪电鼠线路检测 | ✅ 完整保留 (`EfJpujr9`) | 正常上线 |
| 11 | 榴莲云 LiuLianYun | `http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | 200 | 是（自动跳 HTTPS） | 榴莲云线路检测 | ✅ 完整保留 (`cFwn3C3v`) | 保留原始入口，正常上线 |
| 12 | 神行加速 ShenXing | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | 200 | 否 | 线路检测 | ✅ 完整保留 (`5L345JjO`) | 正常上线 |
