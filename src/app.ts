import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'


const app = express()


// Register all middlewares here
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))



app.get('/health', (req, res) => {
  res.send('Hello, World!')
})


export default app
