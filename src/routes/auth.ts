import { Router } from 'express'
import { createInsertSchema } from 'drizzle-zod';
import { users } from '../db/schema.ts';
import { validateBody } from '../middleware/validateBody.ts';
import type { Request, Response } from 'express';
import { db } from '../db/index.ts';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import { env } from '../env.ts'

const signupSchema = createInsertSchema(users, {
    password: (schema) => schema.min(8)
}).pick({ email: true, password: true })


const signInSchema = createInsertSchema(users).pick({ email: true, password: true })


const router = Router()

router.post(`/signup`, [validateBody(signupSchema)], async (req: Request, res: Response) => {

    const { email, password } = req.body;

    const existing = await db.query.users.findFirst({
        where: eq(users.email, email)
    })

    if (existing) {
        return res.status(409).json({ message: "Email already in use" })
    }

    const hashedPassword = await bcrypt.hash(password, 12);


    const [newUser] = await db
        .insert(users)
        .values({ email, password: hashedPassword })
        .returning({ id: users.id, email: users.email })

    const token = jwt.sign({
        id: newUser.id,
        email: newUser.email
    }, env.JWT_SECRET, {
        expiresIn: '7d'
    })

    res.json({ user: newUser, token })

});

router.post(`/signin`, [validateBody(signInSchema)], async (req: Request, res: Response) => {

    const { email, password } = req.body;

    const user = await db.query.users.findFirst({
        where: eq(users.email, email),
    })

    if(!user) {
        return res.status(401).json({ message: "Invalid Credentials" })
    }

    const isValid = await bcrypt.compare(password, user.password)

    if (!isValid) {
        return res.status(401).json({ message: "Invalid Credentials" })
    }


    const token = jwt.sign({
        id: user.id,
        email: user.email
    }, env.JWT_SECRET, {
        expiresIn: '7d'
    })

    res.status(200).json({ token })

})


export default router;
