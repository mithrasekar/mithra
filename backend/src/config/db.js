import pg from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import { env } from './env.js'
import * as schema from '../db/schema/index.js'

export const pool = new pg.Pool({ connectionString: env.DATABASE_URL })

export const db = drizzle(pool, { schema })

export async function checkDatabase() {
  try {
    await pool.query('SELECT 1')
    return 'connected'
  } catch {
    return 'not connected'
  }
}
