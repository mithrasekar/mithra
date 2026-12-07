import { Router } from 'express'
import healthRoutes from './modules/health/route.js'
import categoryRoutes from './modules/categories/route.js'
import productRoutes from './modules/products/route.js'
import customerDetailsRoutes from './modules/customer_details/route.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/categories', categoryRoutes)
router.use('/products', productRoutes)
router.use('/customer-details', customerDetailsRoutes)

export default router
