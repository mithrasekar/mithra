import { timestamp, uuid } from 'drizzle-orm/pg-core'

// Shared column helpers
export const id = () => uuid('id').primaryKey().defaultRandom()
export const createdAt = () => timestamp('created_at', { withTimezone: true }).defaultNow()
export const updatedAt = () =>
  timestamp('updated_at', { withTimezone: true }).$onUpdate(() => new Date())
