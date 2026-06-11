import type { NextFunction, Request, Response } from 'express'
import { db } from '../db/index.ts'
import { eq, and } from 'drizzle-orm'
import { habits } from '../db/schema.ts'
import { z } from 'zod'
import { createInsertSchema } from 'drizzle-zod'


const insertHabit = createInsertSchema(habits)

export const createHabitSchema = insertHabit.pick({ name: true, description: true })

export const habitParamsSchema = z.object({
    habitId: insertHabit.shape.id.unwrap()
})


export type CreateHabitBody = z.infer<typeof createHabitSchema>
export type HabitParams = z.infer<typeof habitParamsSchema>



// POST /api/habits
export const createHabit = async (req: Request<HabitParams, unknown, CreateHabitBody>, res: Response, next: NextFunction) => {

    try {

        const { name, description } = req.body;

        if (!req.user?.id) {
            return res.status(401).json({ message: "User not authenticated" })
        }

        const [newHabit] = await db.insert(habits)
            .values({
                name,
                description,
                userId: req.user?.id
            })
            .returning()

        res.status(201).json(newHabit)


    } catch (error) {

        console.log(JSON.stringify(error, null, 2))
        next(error)
    }

}

// GET /api/habits
export const getHabits = async (req: Request, res: Response, next: NextFunction) => {
    try {

        // check if the req.user?.id is not null
        if (!req.user?.id) {
            return res.status(401).json({ message: 'User not authenticated' })
        }

        // query the habits table and return the results

        const rows = await db.select()
            .from(habits)
            .where(eq(habits.userId, req.user.id));

        return res.status(200).json(rows);

    } catch (error) {
        next(error)
    }
}