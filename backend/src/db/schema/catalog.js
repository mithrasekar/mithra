import { boolean, index, integer, numeric, pgTable, text, uuid, varchar } from 'drizzle-orm/pg-core'
import { packagingType, sellingUnit } from './enums.js'
import { createdAt, id, updatedAt } from './columns.js'

// Broad product group
export const categories = pgTable('categories', {
  id: id(),
  name: varchar('name', { length: 120 }).notNull(),
  slug: varchar('slug', { length: 150 }).notNull().unique(),
  description: text('description'),
  imageUrl: text('image_url'),
  parentCategoryId: uuid('parent_category_id').references(() => categories.id),
  displayOrder: integer('display_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

// Actual products sold by the business
export const products = pgTable('products', {
  id: id(),
  categoryId: uuid('category_id').notNull().references(() => categories.id),

  name: varchar('name', { length: 180 }).notNull(),
  slug: varchar('slug', { length: 200 }).notNull().unique(),
  productCode: varchar('product_code', { length: 80 }).unique(),

  shortDescription: varchar('short_description', { length: 300 }),
  description: text('description'),

  ingredients: text('ingredients'),
  allergenInformation: text('allergen_information'),
  storageInstructions: text('storage_instructions'),
  shelfLifeDays: integer('shelf_life_days'),

  isFeatured: boolean('is_featured').default(false),
  isActive: boolean('is_active').default(true),

  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

// Individual piece, packet, box etc.
export const productVariants = pgTable(
  'product_variants',
  {
    id: id(),
    productId: uuid('product_id').notNull().references(() => products.id),

    sku: varchar('sku', { length: 80 }).notNull().unique(),
    barcode: varchar('barcode', { length: 100 }),

    variantName: varchar('variant_name', { length: 100 }).notNull(),
    sellingUnit: sellingUnit('selling_unit').notNull(),
    unitsPerSale: integer('units_per_sale').notNull().default(1),
    packagingType: packagingType('packaging_type'),

    mrp: numeric('mrp', { precision: 12, scale: 2 }),
    sellingPrice: numeric('selling_price', { precision: 12, scale: 2 }).notNull(),
    costPrice: numeric('cost_price', { precision: 12, scale: 2 }),

    isActive: boolean('is_active').default(true),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index('product_variants_product_id_idx').on(t.productId)],
)

export const productImages = pgTable('product_images', {
  id: id(),
  productId: uuid('product_id').notNull().references(() => products.id),
  variantId: uuid('variant_id').references(() => productVariants.id),

  imageUrl: text('image_url').notNull(),
  altText: varchar('alt_text', { length: 255 }),
  isPrimary: boolean('is_primary').default(false),
  displayOrder: integer('display_order').default(0),
  createdAt: createdAt(),
})
