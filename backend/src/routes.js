import { Router } from 'express'
import healthRoutes from './modules/health/route.js'
import customerDetailsRoutes from './modules/customer_details/route.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/customer-details', customerDetailsRoutes)

export default router
