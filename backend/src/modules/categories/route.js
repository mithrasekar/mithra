import { Router } from 'express'
import { listCategories } from './api/listCategories.js'

const router = Router()

router.get('/', listCategories)

export default router
