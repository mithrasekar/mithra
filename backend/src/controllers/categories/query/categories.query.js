import { and, asc, count, eq } from 'drizzle-orm'
import { db } from '../../../config/db.js'
import { categories, products } from '../../../db/schema/index.js'

// Active categories with the number of active products in each
export function findActiveCategories() {
  return db
    .select({
      id: categories.id,
      name: categories.name,
      slug: categories.slug,
      description: categories.description,
      imageUrl: categories.imageUrl,
      parentCategoryId: categories.parentCategoryId,
      productCount: count(products.id),
    })
    .from(categories)
    .leftJoin(products, and(eq(products.categoryId, categories.id), eq(products.isActive, true)))
    .where(eq(categories.isActive, true))
    .groupBy(categories.id)
    .orderBy(asc(categories.displayOrder), asc(categories.name))
}
