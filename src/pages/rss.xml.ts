import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles')).sort((a, b) =>
    a.id.localeCompare(b.id)
  );

  return rss({
    title: '2027机场推荐｜最新机场评测、线路分析与客户端教程',
    description:
      '2027机场推荐（2027jichangtuijian.blog）持续更新机场排行榜、12家品牌深度档案、IPLC/IEPL/BGP线路科普与Clash/Shadowrocket配置教程。',
    site: context.site ?? 'https://2027jichangtuijian.blog',
    items: articles.map((art) => ({
      title: art.data.title,
      pubDate: new Date(art.data.publishedAt),
      description: art.data.description,
      link: `/articles/${art.id}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
