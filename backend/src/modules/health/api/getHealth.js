import { checkDatabase } from '../../../config/db.js'

export async function getHealth(req, res) {
  const database = await checkDatabase()
  res.json({ status: 'ok', database, time: new Date().toISOString() })
}
