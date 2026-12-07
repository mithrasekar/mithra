import { findProductBySlug } from '../query/products.query.js'

export async function getProduct(req, res) {
  const product = await findProductBySlug(req.validated.params.slug)

  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  res.json({ data: product })
}
