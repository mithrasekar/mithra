import { z } from 'zod'

export const listProductsQuery = z.object({
  category: z.string().trim().max(150).optional(),
  search: z.string().trim().max(100).optional(),
  featured: z.enum(['true', 'false']).transform((v) => v === 'true').optional(),
  sort: z.enum(['name', 'price_asc', 'price_desc', 'newest']).default('name'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
})

export const productSlugParams = z.object({
  slug: z.string().trim().min(1).max(200),
})
