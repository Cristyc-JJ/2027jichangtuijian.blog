<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML Sitemap｜2027机场推荐 (2027jichangtuijian.blog)</title>
        <style>
          body { margin: 0; font-family: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; background: #0a1120; color: #d3deec; padding: 32px 20px; }
          .wrap { max-width: 1080px; margin: 0 auto; }
          h1 { margin: 0 0 8px; color: #f0d082; font-size: 24px; }
          p { margin: 0 0 22px; color: #93a8c3; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; background: #121e34; border: 1px solid rgba(148,179,214,0.2); border-radius: 12px; overflow: hidden; font-size: 13.5px; }
          th { background: #09101f; color: #f0d082; text-align: left; padding: 12px 14px; border-bottom: 1px solid rgba(148,179,214,0.24); }
          td { padding: 10px 14px; border-top: 1px solid rgba(148,179,214,0.1); }
          tr:hover td { background: rgba(56,189,248,0.06); }
          a { color: #2dd4bf; text-decoration: none; }
          a:hover { color: #f0d082; text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>2027机场推荐 · XML Sitemap</h1>
          <p>标准 Sitemap 0.9 协议文件，共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个规范可索引页面，供 Google、Bing 等搜索引擎直接抓取。</p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>页面 URL</th>
                <th>更新日期 (lastmod)</th>
                <th>更新频率</th>
                <th>权重</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                  <td><xsl:value-of select="sitemap:changefreq"/></td>
                  <td><xsl:value-of select="sitemap:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
