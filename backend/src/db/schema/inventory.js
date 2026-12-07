import { date, integer, pgTable, text, timestamp, uniqueIndex, uuid, varchar } from 'drizzle-orm/pg-core'
import { stockMovement } from './enums.js'
import { createdAt, id } from './columns.js'
import { productVariants } from './catalog.js'
import { users } from './users.js'

export const inventories = pgTable('inventories', {
  id: id(),
  variantId: uuid('variant_id').notNull().unique().references(() => productVariants.id),

  stockQuantity: integer('stock_quantity').notNull().default(0),
  reservedQuantity: integer('reserved_quantity').notNull().default(0),
  reorderLevel: integer('reorder_level').default(5),

  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().$onUpdate(() => new Date()),
})

// Optional batch-level stock and expiry tracking
export const productBatches = pgTable(
  'product_batches',
  {
    id: id(),
    variantId: uuid('variant_id').notNull().references(() => productVariants.id),

    batchNumber: varchar('batch_number', { length: 100 }).notNull(),
    manufactureDate: date('manufacture_date'),
    expiryDate: date('expiry_date'),

    initialQuantity: integer('initial_quantity').notNull(),
    remainingQuantity: integer('remaining_quantity').notNull(),

    remarks: text('remarks'),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex('product_batches_variant_batch_uq').on(t.variantId, t.batchNumber)],
)

export const inventoryTransactions = pgTable('inventory_transactions', {
  id: id(),
  variantId: uuid('variant_id').notNull().references(() => productVariants.id),
  batchId: uuid('batch_id').references(() => productBatches.id),

  movementType: stockMovement('movement_type').notNull(),
  quantityChange: integer('quantity_change').notNull(),

  referenceType: varchar('reference_type', { length: 50 }),
  referenceId: uuid('reference_id'),
  remarks: text('remarks'),

  createdBy: uuid('created_by').references(() => users.id),
  createdAt: createdAt(),
})
