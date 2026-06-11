import type { Request, Response } from "express";
import { db } from "../db/index.ts";
import { habitTags, tags } from "../db/schema.ts";
import { createInsertSchema } from "drizzle-zod";
import type z from "zod";
import type { HabitParams } from "./habits.ts";

export const createTagSchema = createInsertSchema(tags).pick({ name: true, color: true })

export type CreateTagBody = z.infer<typeof createTagSchema>



export const getTags = (req: Request<HabitParams, unknown>, res: Response) => {
    
    const { habitId } = req.params

    res.json({ habitId, tags: [] })
}


export const createTag = async (req: Request<HabitParams, unknown, CreateTagBody>, res: Response) => {

    if(!req.user) {
        return res.status(401).json({ message: 'User not authenticated' })
    }

    const { habitId } = req.params
    const { name, color } = req.body
    const { id } = req.user;

    const [newTag] = await db.insert(tags).values({ name, color, userId: id }).returning()

    const [habitTag] = await db.insert(habitTags).values({ tagId: newTag.id, habitId }).returning()

    res.status(200).json({ tag: newTag, habitTag })
}