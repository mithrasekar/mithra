import { Router } from 'express'
import healthRoutes from './controllers/health/route.js'
import categoryRoutes from './controllers/categories/route.js'
import productRoutes from './controllers/products/route.js'
import customerDetailsRoutes from './controllers/customer_details/route.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/categories', categoryRoutes)
router.use('/products', productRoutes)
router.use('/customer-details', customerDetailsRoutes)

export default router
