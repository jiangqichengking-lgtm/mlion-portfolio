import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
const s = z.string(),
  list = s.array();
const image = z.object({
  id: s,
  src: s,
  alt: s,
  aspect: s,
  placeholderNote: s,
});
const cases = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/cases" }),
  schema: z.object({
    title: s,
    shortTitle: s,
    subtitle: s,
    order: z.number(),
    featured: z.boolean(),
    category: s,
    categoryLabel: s,
    role: s,
    timeline: s,
    client: s,
    products: z.array(z.object({ name: s, flavors: s })).default([]),
    deliverables: list,
    accentColor: s,
    palette: list,
    highlightMetrics: z.array(z.object({ label: s, value: s })),
    coverImage: image,
    context: z.object({ background: s, painPoints: list }),
    decisions: z.array(z.object({ title: s, detail: s })),
    sections: z.array(
      z.object({
        type: z.enum([
          "single-full",
          "double-grid",
          "metrics-strip",
          "before-after",
        ]),
        title: s,
        images: image.array(),
      }),
    ),
    outcome: z.object({ summary: s, takeaways: list }),
  }),
});
export const collections = { cases };
