import { Router } from 'express'
import { getHealth } from './api/getHealth.js'

const router = Router()

router.get('/', getHealth)

export default router
