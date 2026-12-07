import { Router } from 'express'
import { validate } from '../../middleware/validate.js'
import { listProductsQuery, productSlugParams } from './validation/products.validation.js'
import { listProducts } from './api/listProducts.js'
import { getProduct } from './api/getProduct.js'

const router = Router()

router.get('/', validate({ query: listProductsQuery }), listProducts)
router.get('/:slug', validate({ params: productSlugParams }), getProduct)

export default router
