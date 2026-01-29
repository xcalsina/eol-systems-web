import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
    collections: {
        projects: defineCollection({
            type: 'page',
            source: ':locale/projects/*.md',
            schema: z.object({
                title: z.string(),
                description: z.string(),
                locale: z.string(),
                client: z.string().optional(),
                sector: z.string().optional(),
                image: z.string().optional(),
                featured: z.boolean().optional(),
                technologies: z.array(z.string()).optional(),
                gallery: z.array(z.string()).optional(),
                results: z.array(
                    z.object({
                        metric: z.string(),
                        value: z.string(),
                    })
                ).optional(),
                url: z.string().optional(),
                date: z.date().optional(),
            })
        }),
        services: defineCollection({
            type: 'page',
            source: ':locale/services/*.md',
            schema: z.object({
                title: z.string(),
                description: z.string(),
                locale: z.string(),
                icon: z.string().optional(),
                features: z.array(z.string()).optional(),
            })
        }),
        pages: defineCollection({
            type: 'page',
            source: ':locale/pages/*.md',
            schema: z.object({
                title: z.string(),
                description: z.string(),
                locale: z.string(),
            })
        })
    }
})
