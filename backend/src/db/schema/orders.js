import { integer, numeric, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'
import { orderChannel, orderStatus, paymentMethod, paymentStatus, paymentType } from './enums.js'
import { createdAt, id, updatedAt } from './columns.js'
import { productVariants } from './catalog.js'
import { users } from './users.js'

const money = (name) => numeric(name, { precision: 12, scale: 2 })
const ts = (name) => timestamp(name, { withTimezone: true })

export const orders = pgTable('orders', {
  id: id(),
  orderNumber: varchar('order_number', { length: 40 }).notNull().unique(),

  userId: uuid('user_id').references(() => users.id),
  salesChannel: orderChannel('sales_channel').notNull(),

  orderStatus: orderStatus('order_status').default('PENDING'),
  paymentMethod: paymentMethod('payment_method'),
  paymentStatus: paymentStatus('payment_status').default('PENDING'),

  customerName: varchar('customer_name', { length: 150 }).notNull(),
  customerPhone: varchar('customer_phone', { length: 20 }).notNull(),
  customerEmail: varchar('customer_email', { length: 255 }),

  subtotal: money('subtotal').notNull(),
  discountAmount: money('discount_amount').default('0'),
  shippingCharge: money('shipping_charge').default('0'),
  taxAmount: money('tax_amount').default('0'),
  totalAmount: money('total_amount').notNull(),

  advanceRequired: money('advance_required').default('0'),
  advancePaid: money('advance_paid').default('0'),
  balanceDue: money('balance_due').default('0'),

  shippingAddressLine1: varchar('shipping_address_line1', { length: 255 }),
  shippingAddressLine2: varchar('shipping_address_line2', { length: 255 }),
  shippingCity: varchar('shipping_city', { length: 100 }),
  shippingState: varchar('shipping_state', { length: 100 }),
  shippingPincode: varchar('shipping_pincode', { length: 10 }),
  shippingCountry: varchar('shipping_country', { length: 100 }),

  notes: text('notes'),
  createdBy: uuid('created_by').references(() => users.id),

  confirmedAt: ts('confirmed_at'),
  deliveredAt: ts('delivered_at'),
  cancelledAt: ts('cancelled_at'),

  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

export const orderItems = pgTable('order_items', {
  id: id(),
  orderId: uuid('order_id').notNull().references(() => orders.id),
  variantId: uuid('variant_id').references(() => productVariants.id),

  // Snapshot of the product at the time of ordering
  productName: varchar('product_name', { length: 180 }).notNull(),
  variantName: varchar('variant_name', { length: 100 }).notNull(),
  sku: varchar('sku', { length: 80 }),

  quantity: integer('quantity').notNull(),
  unitPrice: money('unit_price').notNull(),
  discountAmount: money('discount_amount').default('0'),
  taxAmount: money('tax_amount').default('0'),
  lineTotal: money('line_total').notNull(),

  createdAt: createdAt(),
})

export const payments = pgTable('payments', {
  id: id(),
  orderId: uuid('order_id').notNull().references(() => orders.id),

  paymentType: paymentType('payment_type').notNull(),
  paymentMethod: paymentMethod('payment_method').notNull(),
  paymentStatus: paymentStatus('payment_status').default('PENDING'),

  amount: money('amount').notNull(),

  gatewayOrderId: varchar('gateway_order_id', { length: 150 }),
  gatewayPaymentId: varchar('gateway_payment_id', { length: 150 }),
  transactionReference: varchar('transaction_reference', { length: 150 }),

  paidAt: ts('paid_at'),
  createdAt: createdAt(),
})

export const shipments = pgTable('shipments', {
  id: id(),
  orderId: uuid('order_id').notNull().unique().references(() => orders.id),

  courierName: varchar('courier_name', { length: 120 }),
  trackingNumber: varchar('tracking_number', { length: 150 }),
  trackingUrl: text('tracking_url'),

  shipmentStatus: varchar('shipment_status', { length: 40 }).default('PENDING'),
  shippedAt: ts('shipped_at'),
  deliveredAt: ts('delivered_at'),

  createdAt: createdAt(),
})

export const orderStatusHistory = pgTable('order_status_history', {
  id: id(),
  orderId: uuid('order_id').notNull().references(() => orders.id),

  oldStatus: orderStatus('old_status'),
  newStatus: orderStatus('new_status').notNull(),
  remarks: text('remarks'),
  changedBy: uuid('changed_by').references(() => users.id),
  createdAt: createdAt(),
})
