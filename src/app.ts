import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import authRouter from './routes/auth.ts'
import authMiddleware from './middleware/auth.ts'
import habitsRouter from './routes/habits.ts'
import { env } from './env.ts'

const app = express()


// Register all middlewares here
app.use(helmet())
app.use(cors())
app.use(express.json())

if (env.APP_STAGE !== 'test') {
  app.use(morgan('dev'))
} 


app.use('/api/auth', authRouter)
app.use('/api/habits', habitsRouter)


app.get('/health', (req, res) => {
  res.send('Hello, World!')
})


app.get('/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});



export default app
