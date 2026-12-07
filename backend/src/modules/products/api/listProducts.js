import { findProducts } from '../query/products.query.js'

export async function listProducts(req, res) {
  const filters = req.validated.query
  const { items, total } = await findProducts(filters)

  res.json({
    data: items,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    },
  })
}
