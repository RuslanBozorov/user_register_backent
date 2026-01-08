import { config } from 'dotenv'
import express from 'express'
import userRouter from './routes/user.routes.js'
config()

const app = express()
app.use(express.json())
app.use(userRouter)


app.listen(process.env.PORT,()=> console.log(`Server is running ${process.env.PORT}`));


