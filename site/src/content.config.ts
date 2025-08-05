import { defineCollection, z, reference } from 'astro:content';

import { glob, file } from 'astro/loaders';

const blog = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/posts" }),
	schema: z.object({
		isDraft: z.boolean(),
		author: z.string().default("Skye"),
		tags: z.array(z.string()).optional(),
		footnote: z.string().optional(),
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		relatedPosts: z.array(reference('blog')).optional(),
	})
});

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/projects" }),
	schema: z.object({
		name: z.string(),
		maintained: z.boolean(),
		description: z.string(),
		repo: z.string(),
		tag: z.array(z.string()).optional(),
		tools: z.array(z.string()).optional()
	})
})

export const collections = { blog, projects };
