// Initial categories and products. Safe to run more than once (matches on slug).
// Variants, prices and stock are not seeded: add them from the admin dashboard once confirmed.
import { eq } from 'drizzle-orm'
import { db, pool } from '../config/db.js'
import { categories, products } from './schema/index.js'

const seedCategories = [
  { name: 'Traditional Mittai', slug: 'traditional-mittai', displayOrder: 1 },
  { name: 'Chikki', slug: 'chikki', displayOrder: 2 },
  { name: 'Candies', slug: 'candies', displayOrder: 3 },
  { name: 'Other Traditional Sweets', slug: 'other-traditional-sweets', displayOrder: 4 },
]

const seedProducts = [
  { name: 'Kadalai Mittai', slug: 'kadalai-mittai', category: 'traditional-mittai', isFeatured: true },
  { name: 'Koko Mittai', slug: 'koko-mittai', category: 'traditional-mittai' },
  { name: 'Mixture Mittai', slug: 'mixture-mittai', category: 'traditional-mittai' },
  { name: 'Ellu Mittai', slug: 'ellu-mittai', category: 'traditional-mittai' },
  { name: 'Peanut Chikki', slug: 'peanut-chikki', category: 'chikki' },
  { name: 'Sesame Chikki', slug: 'sesame-chikki', category: 'chikki' },
]

async function seed() {
  for (const c of seedCategories) {
    await db
      .insert(categories)
      .values(c)
      .onConflictDoUpdate({ target: categories.slug, set: { name: c.name, displayOrder: c.displayOrder } })
  }

  for (const { category, ...p } of seedProducts) {
    const [cat] = await db.select({ id: categories.id }).from(categories).where(eq(categories.slug, category))
    await db
      .insert(products)
      .values({ ...p, categoryId: cat.id })
      .onConflictDoUpdate({ target: products.slug, set: { name: p.name, categoryId: cat.id } })
  }

  console.log(`Seeded ${seedCategories.length} categories and ${seedProducts.length} products`)
}

seed()
  .catch((err) => {
    console.error(err)
    process.exitCode = 1
  })
  .finally(() => pool.end())
