import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../env.ts';


const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Not Authenticated" })
    }

    const token = header.split(' ')[1];

    try {
        const decoded = jwt.verify(token, env.JWT_SECRET)
        req.user = decoded as { id: string, email: string }
        next()
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" })
    }
}

export default authMiddleware;