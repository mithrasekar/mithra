import { pgEnum } from 'drizzle-orm/pg-core'

export const userRole = pgEnum('user_role', ['CUSTOMER', 'ADMIN', 'STAFF'])

export const sellingUnit = pgEnum('selling_unit', ['PIECE', 'PACKET', 'BOX', 'JAR', 'BUNDLE', 'OTHER'])

export const packagingType = pgEnum('packaging_type', [
  'INDIVIDUAL', 'POUCH', 'WRAPPER', 'BOX', 'JAR', 'TIN', 'OTHER',
])

export const orderChannel = pgEnum('order_channel', ['ONLINE', 'STORE'])

export const orderStatus = pgEnum('order_status', [
  'PENDING', 'CONFIRMED', 'PROCESSING', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURNED',
])

export const paymentMethod = pgEnum('payment_method', [
  'RAZORPAY', 'UPI', 'CARD', 'NET_BANKING', 'CASH', 'COD',
])

export const paymentStatus = pgEnum('payment_status', [
  'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED',
])

export const paymentType = pgEnum('payment_type', ['FULL_PAYMENT', 'ADVANCE', 'BALANCE', 'COD_COLLECTION'])

export const stockMovement = pgEnum('stock_movement', [
  'OPENING', 'PRODUCTION', 'PURCHASE', 'ONLINE_SALE', 'STORE_SALE', 'RETURN', 'DAMAGE', 'EXPIRY', 'ADJUSTMENT',
])
