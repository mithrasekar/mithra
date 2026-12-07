import { boolean, pgTable, uuid, varchar } from 'drizzle-orm/pg-core'
import { userRole } from './enums.js'
import { createdAt, id, updatedAt } from './columns.js'

export const users = pgTable('users', {
  id: id(),
  name: varchar('name', { length: 150 }).notNull(),
  email: varchar('email', { length: 255 }).unique(),
  phone: varchar('phone', { length: 20 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }),
  role: userRole('role').notNull().default('CUSTOMER'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
})

export const addresses = pgTable('addresses', {
  id: id(),
  userId: uuid('user_id').notNull().references(() => users.id),
  fullName: varchar('full_name', { length: 150 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  addressLine1: varchar('address_line1', { length: 255 }).notNull(),
  addressLine2: varchar('address_line2', { length: 255 }),
  city: varchar('city', { length: 100 }).notNull(),
  state: varchar('state', { length: 100 }).notNull(),
  pincode: varchar('pincode', { length: 10 }).notNull(),
  country: varchar('country', { length: 100 }).default('India'),
  isDefault: boolean('is_default').default(false),
  createdAt: createdAt(),
})
