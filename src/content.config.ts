import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum(['机场推荐', '机场线路', '机场套餐', '品牌评测', '客户端和技术']),
    isPillar: z.boolean().default(false),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()),
    publishedAt: z.string(),
    updatedAt: z.string(),
    coverImage: z.string(),
    coverAlt: z.string(),
    summary: z.string(),
    relatedBrands: z.array(z.string()),
    faqs: z.array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    ),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { articles };
