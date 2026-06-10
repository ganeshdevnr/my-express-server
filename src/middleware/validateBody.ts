import type { Request, Response, NextFunction } from "express"
import { z } from 'zod'

export const validateBody = (schema: z.ZodType) => {

    return (req: Request, res: Response, next: NextFunction) => {


        const result = schema.safeParse(req.body)

        if (result.error) {
            return res.status(400).json({ errors: result.error.issues })
        }

        req.body = result.data

        next()

    }

}