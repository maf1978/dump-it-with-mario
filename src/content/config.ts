import { defineCollection, z } from "astro:content";

const akaSchema = z.object({
  title: z.string(),
  metaDescription: z.string(),
  pageSlug: z.string(),
  pageType: z.enum(["authority", "knowledge", "answer"]),
  hubId: z.number(),
  hubSlug: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).optional(),
  wordCount: z.number().optional(),
  generatedAt: z.string().optional(),
  canonical: z.string().optional(),
  faqSchema: z.record(z.unknown()).optional(),
  locale: z.string().optional(),
});

const aka = defineCollection({ type: "content", schema: akaSchema });
const akaEs = defineCollection({ type: "content", schema: akaSchema });

export const collections = { aka, "aka-es": akaEs };
