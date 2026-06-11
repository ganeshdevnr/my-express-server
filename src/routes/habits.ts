import { Router } from 'express'
import authMiddleware from '../middleware/auth.ts'
import { getHabits, createHabit, createHabitSchema, habitParamsSchema } from '../controllers/habits.ts'
import { validateBody } from '../middleware/validateBody.ts'
import tagsRouter from './tags.ts'
import { validateParams } from '../middleware/validateParams.ts'


const router = Router()

// Protect the below routes using auth middleware
router.use(authMiddleware)


router.get('/', getHabits)
router.post('/', validateBody(createHabitSchema), createHabit)

router.use('/:habitId/tags', validateParams(habitParamsSchema), tagsRouter)

export default router