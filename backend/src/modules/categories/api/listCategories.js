import { findActiveCategories } from '../query/categories.query.js'

export async function listCategories(req, res) {
  const data = await findActiveCategories()
  res.json({ data })
}
