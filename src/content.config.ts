import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { layoutIds } from '@dagilleland/starlight-plugin-layouts/meta';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { topicSchema } from 'starlight-sidebar-topics/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: topicSchema.extend({
				pageLayout: z.enum(layoutIds).optional(),
			}),
		}),
	}),
};
