import { and, asc, count, desc, eq, ilike, or, sql } from 'drizzle-orm'
import { db } from '../../../config/db.js'
import {
  categories,
  inventories,
  productImages,
  productVariants,
  products,
} from '../../../db/schema/index.js'

// Lowest active variant price for a product (null if it has no variants yet)
const minPrice = sql`(
  select min(${productVariants.sellingPrice}) from ${productVariants}
  where ${productVariants.productId} = ${products.id} and ${productVariants.isActive} = true
)`

const primaryImage = sql`(
  select ${productImages.imageUrl} from ${productImages}
  where ${productImages.productId} = ${products.id}
  order by ${productImages.isPrimary} desc, ${productImages.displayOrder} asc
  limit 1
)`

const sortOptions = {
  name: [asc(products.name)],
  price_asc: [sql`${minPrice} asc nulls last`, asc(products.name)],
  price_desc: [sql`${minPrice} desc nulls last`, asc(products.name)],
  newest: [desc(products.createdAt)],
}

export async function findProducts({ category, search, featured, sort, page, limit }) {
  const conditions = [eq(products.isActive, true), eq(categories.isActive, true)]
  if (category) conditions.push(eq(categories.slug, category))
  if (featured !== undefined) conditions.push(eq(products.isFeatured, featured))
  if (search) {
    const term = `%${search}%`
    conditions.push(or(ilike(products.name, term), ilike(products.shortDescription, term)))
  }
  const where = and(...conditions)

  const [items, [{ total }]] = await Promise.all([
    db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        shortDescription: products.shortDescription,
        isFeatured: products.isFeatured,
        category: { name: categories.name, slug: categories.slug },
        startingPrice: sql`${minPrice}`.mapWith(String),
        imageUrl: sql`${primaryImage}`.mapWith(String),
      })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(where)
      .orderBy(...sortOptions[sort])
      .limit(limit)
      .offset((page - 1) * limit),
    db
      .select({ total: count() })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(where),
  ])

  return { items, total }
}

export async function findProductBySlug(slug) {
  const [product] = await db
    .select({
      id: products.id,
      name: products.name,
      slug: products.slug,
      productCode: products.productCode,
      shortDescription: products.shortDescription,
      description: products.description,
      ingredients: products.ingredients,
      allergenInformation: products.allergenInformation,
      storageInstructions: products.storageInstructions,
      shelfLifeDays: products.shelfLifeDays,
      isFeatured: products.isFeatured,
      category: { id: categories.id, name: categories.name, slug: categories.slug },
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(and(eq(products.slug, slug), eq(products.isActive, true)))

  if (!product) return null

  const [variants, images] = await Promise.all([
    db
      .select({
        id: productVariants.id,
        sku: productVariants.sku,
        variantName: productVariants.variantName,
        sellingUnit: productVariants.sellingUnit,
        unitsPerSale: productVariants.unitsPerSale,
        packagingType: productVariants.packagingType,
        mrp: productVariants.mrp,
        sellingPrice: productVariants.sellingPrice,
        // Stock the customer can still buy (stock minus what is held for pending orders)
        availableQuantity: sql`greatest(coalesce(${inventories.stockQuantity} - ${inventories.reservedQuantity}, 0), 0)`.mapWith(Number),
      })
      .from(productVariants)
      .leftJoin(inventories, eq(inventories.variantId, productVariants.id))
      .where(and(eq(productVariants.productId, product.id), eq(productVariants.isActive, true)))
      .orderBy(asc(productVariants.sellingPrice)),
    db
      .select({
        id: productImages.id,
        variantId: productImages.variantId,
        imageUrl: productImages.imageUrl,
        altText: productImages.altText,
        isPrimary: productImages.isPrimary,
      })
      .from(productImages)
      .where(eq(productImages.productId, product.id))
      .orderBy(desc(productImages.isPrimary), asc(productImages.displayOrder)),
  ])

  return {
    ...product,
    variants: variants.map((v) => ({ ...v, inStock: v.availableQuantity > 0 })),
    images,
  }
}
