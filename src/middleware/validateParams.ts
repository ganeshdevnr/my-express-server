import type { Request, Response, NextFunction } from "express";
import { z } from 'zod';

export const validateParams = (schema: z.ZodType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.params)

        if (result.error) {
            return res.status(400).json({ errors: result.error.issues })
        }

        Object.assign(req.params, result.data)

        next()
    }
}